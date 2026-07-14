import { useEffect, useState, useCallback } from "react";
import api from "../api/api";
import SearchFilter from "../components/SearchFilter";
import NoticeList from "../components/NoticeList";

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    api.get("/notices/meta/categories").then((res) => setCategories(res.data.categories));
  }, []);

  const fetchNotices = useCallback(() => {
    setLoading(true);
    const params = { sort };
    if (category !== "All") params.category = category;
    if (query.trim()) params.q = query.trim();

    api
      .get("/notices", { params })
      .then((res) => setNotices(res.data.notices))
      .catch(() => setNotices([]))
      .finally(() => setLoading(false));
  }, [query, category, sort]);

  useEffect(() => {
    const timer = setTimeout(fetchNotices, 300); // debounce keyword search
    return () => clearTimeout(timer);
  }, [fetchNotices]);

  return (
    <>
      <SearchFilter
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
        sort={sort}
        onSortChange={setSort}
        resultCount={notices.length}
      />
      <NoticeList notices={notices} loading={loading} isAdmin={false} />
    </>
  );
}