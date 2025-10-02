import { useEffect, useMemo, useState } from "react";
import { useTriviaData } from "./hooks/useTriviaData";
import CategoryList from "./components/CategoryList";
import CategoryFilter from "./components/CategoryFilter";
import CategoryChart from "./components/CategoryChart";
import DifficultyChart from "./components/DifficultyChart";

export default function App() {
  const {
    categories,
    questions,
    categoryDistribution,
    difficultyDistribution,
    loading,
    error
  } = useTriviaData();

  const [categoryFilter, setCategoryFilter] = useState(null);
  const [theme, setTheme] = useState(() => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const metrics = useMemo(() => {
    const total = questions.length;
    const uniqueCats = new Set(questions.map(q => q.category)).size;
    const avgPerCat = uniqueCats ? (total / uniqueCats).toFixed(1) : 0;
    return { total, uniqueCats, avgPerCat };
  }, [questions]);

  return (
    <div className="container">
      <header className="header">
        <span className="badge">Open Trivia DB</span>
        <h1 className="h1">Trivia Visualization</h1>
        <button
          className="button"
          onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>
      <p className="sub">Explore question distributions by category and difficulty. Filter to a single category to drill down.</p>

      <div className="kpis">
        <div className="kpi">
          <div className="label">Questions loaded</div>
          <div className="value">{metrics.total}</div>
        </div>
        <div className="kpi">
          <div className="label">Unique categories in sample</div>
          <div className="value">{metrics.uniqueCats}</div>
        </div>
        <div className="kpi">
          <div className="label">Avg questions per category</div>
          <div className="value">{metrics.avgPerCat}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3 style={{marginTop: 0}}>Filter</h3>
        <CategoryFilter
          categories={categories}
          value={categoryFilter}
          onChange={setCategoryFilter}
          clearDisabled={!categoryFilter}
        />
        {loading && <p>Loading data…</p>}
        {error && <p role="alert">Error: {error}</p>}
      </div>

      <section className="grid" style={{ marginTop: 16 }}>
        <CategoryChart data={categoryDistribution} filter={categoryFilter} />
        <DifficultyChart data={difficultyDistribution} filter={categoryFilter} questions={questions} />
      </section>

      <section style={{ marginTop: 16 }}>
        <CategoryList categories={categories} />
      </section>

      <footer className="footer">
        Built with <span title="React + Recharts">React & Recharts</span>. Data courtesy of <a className="link" href="https://opentdb.com/" target="_blank" rel="noreferrer">Open Trivia DB</a>.
      </footer>
    </div>
  );
}
