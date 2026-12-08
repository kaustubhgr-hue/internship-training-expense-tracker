import { useState } from "react";
import { CATEGORIES, today } from "../utils";

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES.expense[0]);
  const [date, setDate] = useState(today());

  function changeType(newType) {
    setType(newType);
    setCategory(CATEGORIES[newType][0]); // categories are different for income/expense
  }

  function handleSubmit(e) {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!value || value <= 0) return;

    onAdd({ type, amount: value, category, date });
    setAmount("");
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="type-toggle" role="radiogroup" aria-label="Type">
        {["expense", "income"].map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={type === t}
            className={type === t ? "on " + t : ""}
            onClick={() => changeType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <label>
        Amount (₹)
        <input
          type="number"
          min="0.01"
          step="0.01"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </label>

      <div className="row">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES[type].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
      </div>

      <button type="submit" className="add-btn">
        Add {type}
      </button>
    </form>
  );
}
