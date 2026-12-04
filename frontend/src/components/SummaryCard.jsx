export default function SummaryCard({ title, value, detail }) {
  return (
    <article className="summary-card">
      <p>{title}</p>
      <h2>{value}</h2>
      {detail && <span>{detail}</span>}
    </article>
  );
}
