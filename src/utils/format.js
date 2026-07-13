export function formatINR(amount) {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(amount % 10000000 === 0 ? 0 : 2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)} L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatArea(sqft) {
  return `${sqft.toLocaleString("en-IN")} sq.ft.`;
}

export function timeAgo(days) {
  if (days === 0) return "Listed today";
  if (days === 1) return "Listed yesterday";
  if (days < 30) return `Listed ${days} days ago`;
  const months = Math.floor(days / 30);
  return `Listed ${months} month${months > 1 ? "s" : ""} ago`;
}

export const PRICE_BUCKETS = [
  { label: "Under ₹50 Lakhs", min: 0, max: 5000000 },
  { label: "₹50 Lakhs – ₹1 Crore", min: 5000000, max: 10000000 },
  { label: "₹1 Crore – ₹2 Crore", min: 10000000, max: 20000000 },
  { label: "Above ₹2 Crore", min: 20000000, max: Infinity },
];

export const BEDROOM_BUCKETS = ["1", "2", "3", "4+"];
