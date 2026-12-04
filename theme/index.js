export const colors = {
  bg: "#F6F7FB",
  card: "#FFFFFF",
  text: "#12141A",
  muted: "#8A8F9C",
  primary: "#6C5CE7",
  primarySoft: "#EFECFF",
  income: "#16A34A",
  incomeSoft: "#E8F8EE",
  expense: "#F43F5E",
  expenseSoft: "#FFE9ED",
  border: "#ECEEF3",
};

export const radius = { sm: 10, md: 14, lg: 20, xl: 28 };

export const shadow = {
  shadowColor: "#1B1F3B",
  shadowOpacity: 0.06,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3,
};

export const CURRENCY = "₹";

export const EXPENSE_CATEGORIES = [
  { name: "Food", icon: "coffee", color: "#F59E0B" },
  { name: "Transport", icon: "navigation", color: "#3B82F6" },
  { name: "Shopping", icon: "shopping-bag", color: "#EC4899" },
  { name: "Bills", icon: "file-text", color: "#8B5CF6" },
  { name: "Health", icon: "heart", color: "#10B981" },
  { name: "Fun", icon: "film", color: "#F97316" },
  { name: "Education", icon: "book", color: "#06B6D4" },
  { name: "Other", icon: "grid", color: "#64748B" },
];

export const INCOME_CATEGORIES = [
  { name: "Salary", icon: "briefcase", color: "#16A34A" },
  { name: "Freelance", icon: "monitor", color: "#0EA5E9" },
  { name: "Gift", icon: "gift", color: "#E11D48" },
  { name: "Investments", icon: "trending-up", color: "#7C3AED" },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const getCategory = (name) =>
  ALL_CATEGORIES.find((c) => c.name === name) || { name, icon: "grid", color: "#64748B" };
