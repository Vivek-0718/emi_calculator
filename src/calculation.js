export default function calculate(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const total = emi * months;
  return { emi, total, interest: total - principal };
}