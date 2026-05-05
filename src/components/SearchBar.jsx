export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-input"
        placeholder="Rechercher un titre ou un artiste…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Rechercher une chanson"
      />
      {value && (
        <button
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
        >
          ×
        </button>
      )}
    </div>
  )
}
