// ===== PDF / PRINT DOWNLOAD =====
// Uses browser's native print-to-PDF functionality

function downloadSummary() {
  const salary = parseFloat(document.getElementById("salaryInput").value);
  if (!salary) return;

  const needs   = salary * 0.50;
  const wants   = salary * 0.30;
  const savings = salary * 0.20;
  const rate    = parseFloat(document.getElementById("returnRate").value);
  const years   = parseInt(document.getElementById("projYears").value);

  // Calculate final portfolio value
  const monthlyRate = (rate / 100) / 12;
  const n = years * 12;
  const finalPortfolio = savings * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate);

  const fmt = (v) => "₹" + Math.round(v).toLocaleString("en-IN");
  const today = new Date().toLocaleDateString("en-IN", { year:"numeric", month:"long", day:"numeric" });

  const printHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8"/>
      <title>Salary Budget Summary</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: Arial, sans-serif; color: #1e293b; padding: 32px; font-size: 13px; }
        h1 { font-size: 22px; margin-bottom: 4px; }
        .meta { color: #64748b; margin-bottom: 24px; }
        .section { margin-bottom: 24px; }
        h2 { font-size: 14px; font-weight: 700; margin-bottom: 10px; padding-bottom: 4px; border-bottom: 2px solid #e2e8f0; }
        .cards { display: flex; gap: 12px; margin-bottom: 16px; }
        .card { flex: 1; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; text-align: center; }
        .card .label { font-size: 11px; color: #64748b; }
        .card .val { font-size: 16px; font-weight: 700; margin-top: 4px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
        th { background: #f8fafc; padding: 8px 10px; text-align: left; font-size: 11px; color: #64748b; text-transform: uppercase; }
        td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
        .total td { font-weight: 700; background: #f8fafc; }
        .footer { text-align: center; color: #94a3b8; font-size: 11px; margin-top: 32px; }
        .proj-box { background: #ecfdf5; border-radius: 8px; padding: 16px; }
        .proj-box .row { display: flex; justify-content: space-between; margin-bottom: 6px; }
        .proj-box .row span:last-child { font-weight: 700; color: #059669; }
      </style>
    </head>
    <body>
      <h1>Salary Budget & Investment Report</h1>
      <p class="meta">Generated on ${today} &nbsp;|&nbsp; Monthly Salary: ${fmt(salary)}</p>

      <div class="section">
        <h2>Monthly Snapshot (50 / 30 / 20 Rule)</h2>
        <div class="cards">
          <div class="card"><div class="label">Essentials / Needs</div><div class="val" style="color:#3b82f6">${fmt(needs)}</div><div style="font-size:11px;color:#64748b">50%</div></div>
          <div class="card"><div class="label">Wants / Lifestyle</div><div class="val" style="color:#f59e0b">${fmt(wants)}</div><div style="font-size:11px;color:#64748b">30%</div></div>
          <div class="card"><div class="label">Savings & Investments</div><div class="val" style="color:#10b981">${fmt(savings)}</div><div style="font-size:11px;color:#64748b">20%</div></div>
          <div class="card"><div class="label">Emergency Fund Goal</div><div class="val" style="color:#ef4444">${fmt(salary * 6)}</div><div style="font-size:11px;color:#64748b">6 Months</div></div>
        </div>
      </div>

      <div class="section">
        <h2>Essentials / Needs Breakdown (50%)</h2>
        <table>
          <tr><th>Category</th><th>%</th><th>Amount</th></tr>
          ${buildNeedsRows(needs)}
          <tr class="total"><td>Total</td><td>100%</td><td>${fmt(needs)}</td></tr>
        </table>
      </div>

      <div class="section">
        <h2>Wants / Lifestyle Breakdown (30%)</h2>
        <table>
          <tr><th>Category</th><th>%</th><th>Amount</th></tr>
          ${buildWantsRows(wants)}
          <tr class="total"><td>Total</td><td>100%</td><td>${fmt(wants)}</td></tr>
        </table>
      </div>

      <div class="section">
        <h2>Savings & Investments Breakdown (20%)</h2>
        <table>
          <tr><th>Category</th><th>%</th><th>Amount</th></tr>
          ${buildSavingsRows(savings)}
          <tr class="total"><td>Total</td><td>100%</td><td>${fmt(savings)}</td></tr>
        </table>
      </div>

      <div class="section">
        <h2>Investment Projection</h2>
        <div class="proj-box">
          <div class="row"><span>Monthly Investment</span><span>${fmt(savings)}</span></div>
          <div class="row"><span>Annual Return Rate</span><span>${rate}%</span></div>
          <div class="row"><span>Projection Period</span><span>${years} years</span></div>
          <div class="row"><span>Total Amount Invested</span><span>${fmt(savings * years * 12)}</span></div>
          <div class="row"><span>Projected Portfolio Value</span><span>${fmt(finalPortfolio)}</span></div>
          <div class="row"><span>Wealth Gained</span><span>${fmt(finalPortfolio - savings * years * 12)}</span></div>
        </div>
      </div>

      <div class="footer">Salary Budget & Investment Calculator &nbsp;|&nbsp; For informational purposes only</div>
    </body>
    </html>
  `;

  function buildNeedsRows(total) {
    return BUDGET.needs.items.map(i =>
      `<tr><td>${i.name}</td><td>${(i.pct*100).toFixed(0)}%</td><td>${fmt(total*i.pct)}</td></tr>`
    ).join("");
  }
  function buildWantsRows(total) {
    return BUDGET.wants.items.map(i =>
      `<tr><td>${i.name}</td><td>${(i.pct*100).toFixed(0)}%</td><td>${fmt(total*i.pct)}</td></tr>`
    ).join("");
  }
  function buildSavingsRows(total) {
    return BUDGET.savings.items.map(i =>
      `<tr><td>${i.name}</td><td>${(i.pct*100).toFixed(0)}%</td><td>${fmt(total*i.pct)}</td></tr>`
    ).join("");
  }

  const win = window.open("", "_blank");
  win.document.write(printHTML);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 500);
}
