export default function CategoryList({ categories }) {
  return (
    <div className="card">
      <h3 style={{marginTop: 0}}>Categories</h3>
      <div className="list" role="list">
        {categories.map((c) => (
          <div className="list-item" role="listitem" key={c.id}>
            <span>{c.name}</span>
            <span className="badge">id: {c.id}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
