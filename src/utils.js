export const CATEGORIES = {
  expense: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Education", "Other"],
  income: ["Pocket money", "Salary", "Freelance", "Gift", "Other"],
};

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatMoney(amount) {
  return rupees.format(amount);
}

// "2026-12" -> "December 2026"
export function formatMonth(key) {
  const [year, month] = key.split("-");
  return new Date(year, month - 1).toLocaleString("en-IN", { month: "long", year: "numeric" });
}

// "2026-12-09" -> "09 Dec"
export function formatDay(dateStr) {
  const [year, month, day] = dateStr.split("-");
  return new Date(year, month - 1, day).toLocaleString("en-IN", { day: "2-digit", month: "short" });
}

// today's date as YYYY-MM-DD in local time (toISOString would use UTC)
export function today() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}
