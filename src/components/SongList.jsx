import { useState, useMemo } from 'react'

const PAGE_SIZE = 20

function SongRow({ song }) {
  return (
    <tr className="song-row">
      <td className="song-title">{song.title}</td>
      <td className="song-artist">{song.artist}</td>
      <td className="song-year">{song.year}</td>
      <td className="song-lang">{song.language}</td>
      <td className="song-badges">
        {song.duo && <span className="badge badge-duo">Duo</span>}
        {song.explicit && <span className="badge badge-explicit">Explicite</span>}
        {song.isNew && <span className="badge badge-new">Nouveau</span>}
      </td>
    </tr>
  )
}

export default function SongList({ songs }) {
  const [page, setPage] = useState(1)

  // Clamp page to valid range when songs list changes
  const totalPages = Math.max(1, Math.ceil(songs.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)

  const pageSongs = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return songs.slice(start, start + PAGE_SIZE)
  }, [songs, safePage])

  const goTo = (p) => setPage(Math.max(1, Math.min(totalPages, p)))

  // Show at most 7 page buttons around current page
  const pageNumbers = (() => {
    const delta = 3
    const range = []
    const left = Math.max(1, safePage - delta)
    const right = Math.min(totalPages, safePage + delta)
    for (let i = left; i <= right; i++) range.push(i)
    return range
  })()

  if (songs.length === 0) {
    return (
      <div className="no-results">
        <p>Aucune chanson trouvée. Essayez un autre terme.</p>
      </div>
    )
  }

  return (
    <div className="song-list">
      <p className="song-count">
        {songs.length} chanson{songs.length > 1 ? 's' : ''} · Page {safePage}/{totalPages}
      </p>

      <div className="table-wrapper">
        <table className="song-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Artiste</th>
              <th>Année</th>
              <th>Langue</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pageSongs.map((song) => (
              <SongRow key={song.id} song={song} />
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Pagination">
          <button
            className="page-btn"
            onClick={() => goTo(1)}
            disabled={safePage === 1}
            aria-label="Première page"
          >
            «
          </button>
          <button
            className="page-btn"
            onClick={() => goTo(safePage - 1)}
            disabled={safePage === 1}
            aria-label="Page précédente"
          >
            ‹
          </button>

          {pageNumbers[0] > 1 && (
            <>
              <button className="page-btn" onClick={() => goTo(1)}>1</button>
              {pageNumbers[0] > 2 && <span className="page-ellipsis">…</span>}
            </>
          )}

          {pageNumbers.map((n) => (
            <button
              key={n}
              className={`page-btn${n === safePage ? ' active' : ''}`}
              onClick={() => goTo(n)}
              aria-current={n === safePage ? 'page' : undefined}
            >
              {n}
            </button>
          ))}

          {pageNumbers[pageNumbers.length - 1] < totalPages && (
            <>
              {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                <span className="page-ellipsis">…</span>
              )}
              <button className="page-btn" onClick={() => goTo(totalPages)}>
                {totalPages}
              </button>
            </>
          )}

          <button
            className="page-btn"
            onClick={() => goTo(safePage + 1)}
            disabled={safePage === totalPages}
            aria-label="Page suivante"
          >
            ›
          </button>
          <button
            className="page-btn"
            onClick={() => goTo(totalPages)}
            disabled={safePage === totalPages}
            aria-label="Dernière page"
          >
            »
          </button>
        </nav>
      )}
    </div>
  )
}
