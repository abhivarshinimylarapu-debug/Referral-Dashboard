import "../styles/SearchFilter.css";

function SearchFilter({
  search,
  setSearch,
  sortBy,
  setSortBy,
  setCurrentPage,
}) {
  return (
    <div className="search-filter">

      <input
        type="text"
        placeholder="Search referrals..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select
        value={sortBy}
        onChange={(e) => {
          setSortBy(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="Newest">
          Newest First
        </option>

        <option value="Oldest">
          Oldest First
        </option>

      </select>

    </div>
  );
}

export default SearchFilter;