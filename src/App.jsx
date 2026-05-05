import { useState, useEffect, useCallback, useMemo } from 'react'
import Papa from 'papaparse'
import Carousel from './components/Carousel'
import SongList from './components/SongList'
import SearchBar from './components/SearchBar'
import './App.css'

const KARAFUN_CSV_URL =
  'https://www.karafun.fr/cl/3107312/bec3a197473bfd26291b8b6ef7bc6076/'
const LOCAL_CSV_URL = '/catalog.csv'

function App() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const parseCsv = useCallback((csvText) => {
    const result = Papa.parse(csvText, {
      header: true,
      delimiter: ';',
      skipEmptyLines: true,
    })
    const parsed = result.data.map((row, index) => ({
      id: index,
      title: row['Title'] || row['Titre'] || '',
      artist: row['Artist'] || row['Artiste'] || '',
      year: row['Year'] || row['Année'] || '',
      language: row['Language'] || row['Langue'] || '',
      duo: row['Duo'] === 'Yes' || row['Duo'] === 'Oui',
      explicit: row['Explicit'] === 'Yes' || row['Explicit'] === 'Oui',
      isNew: row['New'] === 'Yes' || row['New'] === 'Oui',
    }))
    return parsed.filter((s) => s.title && s.artist)
  }, [])

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)

      const sources = [KARAFUN_CSV_URL, LOCAL_CSV_URL]
      for (const url of sources) {
        try {
          const res = await fetch(url)
          if (!res.ok) continue
          const text = await res.text()
          const parsed = parseCsv(text)
          if (parsed.length > 0) {
            setSongs(parsed)
            setLoading(false)
            return
          }
        } catch {
          // try next source
        }
      }
      setError('Impossible de charger le catalogue. Vérifiez votre connexion.')
      setLoading(false)
    }
    load()
  }, [parseCsv])

  const filteredSongs = useMemo(() => {
    if (!searchQuery.trim()) return songs
    const q = searchQuery.toLowerCase()
    return songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q),
    )
  }, [searchQuery, songs])

  const top50 = useMemo(() => songs.slice(0, 50), [songs])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Chargement du catalogue…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="mic-icon">🎤</span>
          <h1>Karaoké Catalog</h1>
          <p className="subtitle">{songs.length} chansons disponibles</p>
        </div>
      </header>

      <main>
        <section className="section">
          <h2 className="section-title">🏆 Top 50</h2>
          <Carousel songs={top50} />
        </section>

        <section className="section">
          <h2 className="section-title">🎵 Toutes les chansons</h2>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <SongList songs={filteredSongs} />
        </section>
      </main>

      <footer className="footer">
        <p>Catalogue Karafun · Bonne chanson ! 🎶</p>
      </footer>
    </div>
  )
}

export default App
