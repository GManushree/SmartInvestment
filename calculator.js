// ===== UTILITY =====

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function pctLabel(p) {
  return (p * 100).toFixed(0) + "%";
}

// ===== MAIN CALCULATE =====

function calculate() {
  const raw = parseFloat(document.getElementById("salaryInput").value);
  if (!raw || raw <= 0) {
    alert("Please enter a valid monthly salary!");
    return;
  }

  const salary = raw;
  const needsAmt   = salary * BUDGET.needs.percentage;
  const wantsAmt   = salary * BUDGET.wants.percentage;
  const savingsAmt = salary * BUDGET.savings.percentage;
  const emergAmt   = salary * 6;

  // Update snapshot cards
  document.getElementById("needsAmount").textContent   = fmt(needsAmt);
  document.getElementById("wantsAmount").textContent   = fmt(wantsAmt);
  document.getElementById("savingsAmount").textContent = fmt(savingsAmt);
  document.getElementById("emergencyAmount").textContent = fmt(emergAmt);

  // Fill tables
  fillTable("needsTable",   BUDGET.needs.items,   needsAmt,   "needsTotal");
  fillTable("wantsTable",   BUDGET.wants.items,   wantsAmt,   "wantsTotal");
  fillTable("savingsTable", BUDGET.savings.items, savingsAmt, "savingsTotal");

  // Build charts
  buildOverviewChart(needsAmt, wantsAmt, savingsAmt);
  buildPieChart("needsChart",   BUDGET.needs.items,   needsAmt,   paletteBlue);
  buildPieChart("wantsChart",   BUDGET.wants.items,   wantsAmt,   paletteAmber);
  buildPieChart("savingsChart", BUDGET.savings.items, savingsAmt, paletteGreen);

  // Projection
  updateProjection(savingsAmt);

  // Tips
  buildTips();

  // Show results
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

function fillTable(tbodyId, items, total, footerId) {
  const tbody = document.getElementById(tbodyId);
  tbody.innerHTML = "";
  items.forEach(item => {
    const amount = total * item.pct;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${pctLabel(item.pct)}</td>
      <td class="amount-cell">${fmt(amount)}</td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById(footerId).textContent = fmt(total);
}

function buildTips() {
  const grid = document.getElementById("tipsGrid");
  grid.innerHTML = "";
  TIPS.forEach(tip => {
    const div = document.createElement("div");
    div.className = "tip-card";
    div.style.borderColor = tip.color;
    div.innerHTML = `
      <div class="tip-icon">${tip.icon}</div>
      <div class="tip-title">${tip.title}</div>
      <div class="tip-body">${tip.body}</div>
    `;
    grid.appendChild(div);
  });
}

// ===== PROJECTION =====

function updateProjection(overrideSavings) {
  const salaryInput = parseFloat(document.getElementById("salaryInput").value);
  if (!salaryInput || salaryInput <= 0) return;

  const monthly = overrideSavings !== undefined
    ? overrideSavings
    : salaryInput * BUDGET.savings.percentage;

  const rate  = parseFloat(document.getElementById("returnRate").value) / 100;
  const years = parseInt(document.getElementById("projYears").value);

  const labels     = [];
  const invested   = [];
  const projected  = [];
  const monthlyRate = rate / 12;

  for (let y = 0; y <= years; y++) {
    const n = y * 12;
    const inv  = monthly * n;
    const proj = monthly * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate) || 0;
    labels.push("Yr " + y);
    invested.push(Math.round(inv));
    projected.push(Math.round(proj));
  }

  buildProjectionChart(labels, invested, projected);

  const totalInvested = monthly * years * 12;
  const finalValue    = projected[projected.length - 1];
  const gains         = finalValue - totalInvested;

  document.getElementById("projectionSummary").innerHTML = `
    <div class="proj-stat">
      <div class="ps-label">Monthly Investment</div>
      <div class="ps-value" style="color:#3b82f6">${fmt(monthly)}</div>
    </div>
    <div class="proj-stat">
      <div class="ps-label">Total Invested (${years} yrs)</div>
      <div class="ps-value" style="color:#f59e0b">${fmt(totalInvested)}</div>
    </div>
    <div class="proj-stat">
      <div class="ps-label">Portfolio Value</div>
      <div class="ps-value" style="color:#10b981">${fmt(finalValue)}</div>
    </div>
  `;
}

// ===== RESET =====

function resetCalc() {
  document.getElementById("salaryInput").value = "";
  document.getElementById("results").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  // destroy charts
  destroyAllCharts();
}
