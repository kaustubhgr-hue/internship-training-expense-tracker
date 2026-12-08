import { formatDay, formatMoney } from "../utils";

export default function TransactionList({ transactions }) {
  if (transactions.length === 0) {
    return <p className="empty">Nothing written down yet.</p>;
  }

  let totalIn = 0;
  let totalOut = 0;
  for (const t of transactions) {
    if (t.type === "income") totalIn += t.amount;
    else totalOut += t.amount;
  }

  return (
    <table className="ledger-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th className="num">In</th>
          <th className="num">Out</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{formatDay(t.date)}</td>
            <td>{t.category}</td>
            <td className="num">{t.type === "income" ? formatMoney(t.amount) : ""}</td>
            <td className="num out">{t.type === "expense" ? formatMoney(t.amount) : ""}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan="2">Total</td>
          <td className="num">{formatMoney(totalIn)}</td>
          <td className="num out">{formatMoney(totalOut)}</td>
        </tr>
      </tfoot>
    </table>
  );
}
