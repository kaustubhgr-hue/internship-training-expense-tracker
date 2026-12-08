import { useEffect, useState } from "react";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import MonthFilter from "./components/MonthFilter";
import TransactionList from "./components/TransactionList";
import CategoryChart from "./components/CategoryChart";

function loadTransactions() {
  try {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [month, setMonth] = useState("all");

  // save every time the list changes
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(t) {
    setTransactions((prev) => [...prev, { ...t, id: crypto.randomUUID() }]);
  }

  // every month that has at least one entry, newest first
  const months = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort().reverse();

  const shown = transactions
    .filter((t) => month === "all" || t.date.startsWith(month))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="desk">
      <header className="title">
        <h1>Expense Tracker</h1>
        <p>personal account book</p>
      </header>

      <div className="top-row">
        <section className="page">
          <Balance transactions={transactions} />
          <TransactionForm onAdd={addTransaction} />
        </section>

        <section className="page">
          <div className="section-head">
            <h2>Spending by category</h2>
          </div>
          <CategoryChart transactions={shown} />
        </section>
      </div>

      <section className="page ledger">
        <div className="section-head">
          <h2>Ledger</h2>
          <MonthFilter months={months} value={month} onChange={setMonth} />
        </div>
        <TransactionList transactions={shown} />
      </section>
    </div>
  );
}
