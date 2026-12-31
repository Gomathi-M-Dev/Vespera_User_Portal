export const sources = [
  { name: "Chase Checking •••• 4821", note: "Instant ACH · $0.00 fee", fee: 0 },
  { name: "Visa Debit •••• 9012", note: "Immediate · 1.5% card fee", fee: 0.015 },
];



export const money = (value) =>
  "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
