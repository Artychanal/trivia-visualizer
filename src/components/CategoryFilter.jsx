export default function CategoryFilter({ categories, value, onChange, clearDisabled }) {
  return (
    <div className="toolbar">
      <select
        className="select"
        value={value || ""}
        onChange={(e) => onChange(e.target.value || null)}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.name}>{c.name}</option>
        ))}
      </select>
      <button className="button secondary" disabled={clearDisabled} onClick={() => onChange(null)}>
        Reset
      </button>
    </div>
  );
}
