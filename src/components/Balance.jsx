import { formatMoney } from "../utils";

export default function Balance({ transactions }) {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  const balance = income - expense;

  return (
    <div className="balance">
      <span className="label">Balance</span>
      <span className={"amount" + (balance < 0 ? " neg" : "")}>{formatMoney(balance)}</span>
      <div className="split">
        <span>in {formatMoney(income)}</span>
        <span className="out">out {formatMoney(expense)}</span>
      </div>
    </div>
  );
}
