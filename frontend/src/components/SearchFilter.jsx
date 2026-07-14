export default function SearchFilter({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  categories,
  sort,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search notices by keyword..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="Search notices"
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select value={sort} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort order">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>

      <span className="toolbar__count">
        {resultCount} {resultCount === 1 ? "notice" : "notices"} pinned
      </span>
    </div>
  );
}