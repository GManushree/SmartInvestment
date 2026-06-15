// ===== COLOR PALETTES =====
const paletteBlue  = ["#3b82f6","#60a5fa","#93c5fd","#1d4ed8","#bfdbfe","#2563eb"];
const paletteAmber = ["#f59e0b","#fbbf24","#fcd34d","#d97706","#fde68a","#b45309"];
const paletteGreen = ["#10b981","#34d399","#6ee7b7","#059669","#a7f3d0","#047857"];

const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function destroyAllCharts() {
  Object.keys(chartInstances).forEach(id => {
    chartInstances[id].destroy();
    delete chartInstances[id];
  });
}

// ===== OVERVIEW BAR CHART =====
function buildOverviewChart(needs, wants, savings) {
  destroyChart("overviewChart");
  const ctx = document.getElementById("overviewChart").getContext("2d");
  chartInstances["overviewChart"] = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Needs (50%)", "Wants (30%)", "Savings (20%)"],
      datasets: [{
        label: "Amount (₹)",
        data: [needs, wants, savings],
        backgroundColor: ["#3b82f6","#f59e0b","#10b981"],
        borderRadius: 10,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => "₹" + ctx.parsed.y.toLocaleString("en-IN")
          }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: v => "₹" + (v/1000).toFixed(0) + "k"
          },
          grid: { color: "#f1f5f9" }
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ===== DOUGHNUT PIE CHART =====
function buildPieChart(canvasId, items, total, palette) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId).getContext("2d");
  chartInstances[canvasId] = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: items.map(i => i.name),
      datasets: [{
        data: items.map(i => Math.round(total * i.pct)),
        backgroundColor: palette,
        borderWidth: 2,
        borderColor: "#fff",
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            font: { size: 11, family: "Inter" },
            padding: 12,
            boxWidth: 12
          }
        },
        tooltip: {
          callbacks: {
            label: ctx => {
              const val = ctx.parsed;
              return ` ₹${val.toLocaleString("en-IN")}`;
            }
          }
        }
      }
    }
  });
}

// ===== PROJECTION LINE CHART =====
function buildProjectionChart(labels, invested, projected) {
  destroyChart("projectionChart");
  const ctx = document.getElementById("projectionChart").getContext("2d");
  chartInstances["projectionChart"] = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Amount Invested",
          data: invested,
          borderColor: "#f59e0b",
          backgroundColor: "rgba(245,158,11,0.08)",
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          borderWidth: 2,
        },
        {
          label: "Portfolio Value (with returns)",
          data: projected,
          borderColor: "#10b981",
          backgroundColor: "rgba(16,185,129,0.10)",
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          borderWidth: 2,
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: "index", intersect: false },
      plugins: {
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString("en-IN")}`
          }
        },
        legend: {
          labels: { font: { size: 13, family: "Inter" }, padding: 16 }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: v => {
              if (v >= 1e7) return "₹" + (v/1e7).toFixed(1) + "Cr";
              if (v >= 1e5) return "₹" + (v/1e5).toFixed(1) + "L";
              return "₹" + (v/1000).toFixed(0) + "k";
            }
          },
          grid: { color: "#f1f5f9" }
        },
        x: { grid: { display: false } }
      }
    }
  });
}
