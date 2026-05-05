import { useState, useEffect, useRef } from 'react'

function SongCard({ song, rank }) {
  return (
    <div className="carousel-card">
      <span className="carousel-rank">#{rank}</span>
      <div className="carousel-card-body">
        <p className="carousel-title">{song.title}</p>
        <p className="carousel-artist">{song.artist}</p>
        <div className="carousel-badges">
          {song.duo && <span className="badge badge-duo">Duo</span>}
          {song.explicit && <span className="badge badge-explicit">Explicite</span>}
          {song.isNew && <span className="badge badge-new">Nouveau</span>}
        </div>
      </div>
    </div>
  )
}

export default function Carousel({ songs }) {
  const [index, setIndex] = useState(0)
  const trackRef = useRef(null)
  const touchStartX = useRef(null)

  const visibleCount = 3
  const total = songs.length
  const maxIndex = Math.max(0, total - visibleCount)

  const prev = () => setIndex((i) => Math.max(0, i - 1))
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1))

  // Auto-advance every 4 seconds
  useEffect(() => {
    if (total === 0) return
    const timer = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1))
    }, 4000)
    return () => clearInterval(timer)
  }, [total, maxIndex])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev()
    }
    touchStartX.current = null
  }

  if (songs.length === 0) return null

  return (
    <div className="carousel">
      <button
        className="carousel-btn carousel-btn-prev"
        onClick={prev}
        disabled={index === 0}
        aria-label="Précédent"
      >
        ‹
      </button>

      <div
        className="carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className="carousel-track"
          style={{ transform: `translateX(calc(-${index} * (100% / ${visibleCount})))` }}
        >
          {songs.map((song, i) => (
            <SongCard key={song.id} song={song} rank={i + 1} />
          ))}
        </div>
      </div>

      <button
        className="carousel-btn carousel-btn-next"
        onClick={next}
        disabled={index >= maxIndex}
        aria-label="Suivant"
      >
        ›
      </button>

      <div className="carousel-dots">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            className={`carousel-dot${i === index ? ' active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Aller à la position ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
