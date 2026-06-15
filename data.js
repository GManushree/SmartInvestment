// ===== BUDGET DATA (from Excel) =====

const BUDGET = {
  needs: {
    percentage: 0.50,
    label: "Essentials / Needs",
    items: [
      { name: "Rent & Utilities",   pct: 0.30 },
      { name: "Groceries & Food",   pct: 0.20 },
      { name: "Transportation",     pct: 0.10 },
      { name: "Insurance & EMI",    pct: 0.20 },
      { name: "Healthcare",         pct: 0.05 },
      { name: "Other Essentials",   pct: 0.15 },
    ]
  },
  wants: {
    percentage: 0.30,
    label: "Wants / Lifestyle",
    items: [
      { name: "Shopping",                     pct: 0.30 },
      { name: "Dining & Entertainment",        pct: 0.30 },
      { name: "Subscriptions & Activities",    pct: 0.20 },
      { name: "Travel & Holidays",             pct: 0.10 },
      { name: "Miscellaneous Wants",           pct: 0.10 },
    ]
  },
  savings: {
    percentage: 0.20,
    label: "Savings & Investments",
    items: [
      { name: "Emergency Fund Contribution", pct: 0.25 },
      { name: "Retirement Planning",         pct: 0.40 },
      { name: "Child/Education Planning",    pct: 0.15 },
      { name: "Home Planning",               pct: 0.10 },
      { name: "Other Investments",           pct: 0.10 },
    ]
  }
};

const TIPS = [
  {
    icon: "🚨",
    title: "Build Your Emergency Fund First",
    body: "Aim for 6 months of expenses saved up before aggressive investing. This is your financial safety net.",
    color: "#ef4444"
  },
  {
    icon: "📊",
    title: "Follow the 50/30/20 Rule",
    body: "50% for needs, 30% for wants, 20% for savings. This classic framework keeps your budget balanced.",
    color: "#3b82f6"
  },
  {
    icon: "🔄",
    title: "Automate Your Investments",
    body: "Set up SIPs (Systematic Investment Plans) so savings happen automatically before you can spend them.",
    color: "#10b981"
  },
  {
    icon: "📉",
    title: "Reduce High-Interest Debt",
    body: "If you have credit card debt or personal loans, pay them off before investing — the interest saved is your guaranteed return.",
    color: "#f59e0b"
  },
  {
    icon: "🧾",
    title: "Track Every Expense",
    body: "Use apps like Walnut, Money Manager, or a simple spreadsheet to log spending. Awareness leads to better decisions.",
    color: "#8b5cf6"
  },
  {
    icon: "🌱",
    title: "Start Investing Early",
    body: "Even ₹500/month invested at age 22 grows far more than ₹5000/month started at 35. Time is your biggest asset.",
    color: "#06b6d4"
  },
];
