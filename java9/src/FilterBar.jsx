export default function FilterBar({ search, onSearchChange }) {
  return (
    <div className="controls">
      <label htmlFor="search">Kërko aktivitet:</label>
      <input
        id="search"
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="p.sh. poster"
      />
    </div>
  );
}