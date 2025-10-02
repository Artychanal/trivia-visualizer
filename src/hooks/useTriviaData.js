import { useEffect, useMemo, useState } from "react";

export function useTriviaData() {
  const [categories, setCategories] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setErr(null);
      try {
        const catRes = await fetch("https://opentdb.com/api_category.php");
        if (!catRes.ok) throw new Error("Failed to load categories");
        const catJson = await catRes.json();

        const qRes = await fetch("https://opentdb.com/api.php?amount=50");
        if (!qRes.ok) throw new Error("Failed to load questions");
        const qJson = await qRes.json();

        if (!cancelled) {
          setCategories(catJson?.trivia_categories ?? []);
          setQuestions(Array.isArray(qJson?.results) ? qJson.results : []);
        }
      } catch (e) {
        if (!cancelled) setErr(e.message || "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const derived = useMemo(() => {
    const byCategory = new Map();
    for (const q of questions) {
      const cat = q.category || "Unknown";
      byCategory.set(cat, (byCategory.get(cat) || 0) + 1);
    }
    const categoryDistribution = [...byCategory.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const difficultyCounts = { easy: 0, medium: 0, hard: 0, unknown: 0 };
    for (const q of questions) {
      const d = (q.difficulty || "unknown").toLowerCase();
      if (d in difficultyCounts) difficultyCounts[d] += 1;
      else difficultyCounts.unknown += 1;
    }
    const difficultyDistribution = Object.entries(difficultyCounts)
      .filter(([, v]) => v > 0)
      .map(([name, count]) => ({ name, count }));

    return { categoryDistribution, difficultyDistribution };
  }, [questions]);

  return {
    categories,
    questions,
    ...derived,
    loading,
    error: err
  };
}
