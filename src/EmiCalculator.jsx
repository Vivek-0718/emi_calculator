import { useState } from "react";
import Input from "./components/Input";
import calculate from "./calculation";

export default function EmiCalculator() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("20");
  const [unit, setUnit] = useState("years");

  function check(raw, min, max, whole = false) {
    if (raw.trim() === "") return "Enter a value.";
    const n = Number(raw);
    if (!Number.isFinite(n)) return "Enter a number.";
    if (n < min || n > max)
      return `Enter a value from ${min} to ${max}.`;
    if (whole && !Number.isInteger(n)) return "Enter a whole number.";
    return "";
  }
  const errors = {
    amount: check(amount, 1000, 100000000),
    rate: check(rate, 0, 50),
    tenure:
      unit === "years"
        ? check(tenure, 1, 40, true)
        : check(tenure, 1, 480, true),
  };

  const months = Number(tenure) * (unit === "years" ? 12 : 1);
  const result = calculate(Number(amount), Number(rate), months);

  return (
    <main className="emi">
      <h1>Loan EMI calculator</h1>

      <Input
        id="amount"
        label="Loan amount (₹)"
        value={amount}
        onChange={setAmount}
        error={errors.amount}
      />
      <Input
        id="rate"
        label="Interest rate (% per year)"
        value={rate}
        onChange={setRate}
        error={errors.rate}
      />

      <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
        <Input
          id="tenure"
          label="Tenure"
          value={tenure}
          onChange={setTenure}
          error={errors.tenure}
        />
        <select
          id="period"
          value={unit}
          style={{ marginBottom: "1rem" }}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="years">years</option>
          <option value="months">months</option>
        </select>
      </div>

      <div className="results">
        {!errors.amount && !errors.rate && !errors.tenure ? (
          <>
            <div
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ marginBottom: "0.5rem" }}>Monthly EMI</div>
              <strong>{result.emi.toFixed(2)}</strong>
            </div>
            <div
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ marginBottom: "0.5rem" }}>Principal</div>
              <div>{Number(amount).toFixed(2)}</div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ marginBottom: "0.5rem" }}>Total interest</div>
              <div>{result.interest.toFixed(2)}</div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ marginBottom: "0.5rem" }}>Total payment</div>
              <div>{result.total.toFixed(2)}</div>
            </div>
          </>
        ) : (
          <p>Fix the highlighted fields to see your EMI.</p>
        )}
      </div>
    </main>
  );
}
