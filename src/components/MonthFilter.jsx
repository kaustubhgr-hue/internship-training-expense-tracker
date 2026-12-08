import { formatMonth } from "../utils";

export default function MonthFilter({ months, value, onChange }) {
  return (
    <select className="month-filter" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Filter by month">
      <option value="all">All months</option>
      {months.map((m) => (
        <option key={m} value={m}>
          {formatMonth(m)}
        </option>
      ))}
    </select>
  );
}
