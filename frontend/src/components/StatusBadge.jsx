export default function StatusBadge({ status }) {
  return <span className={`badge ${(status || "Open").toLowerCase()}`}>{status || "Open"}</span>;
}
