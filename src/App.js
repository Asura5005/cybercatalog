import React, { useState, useEffect } from 'react';
import films from './data/films';
import games from './data/games';
import Card from './components/Card';
import FeaturedSlider from './components/FeaturedSlider';

export default function App() {
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("night");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const colors = theme === "night"
    ? { bg: "#181818", fg: "#fff", card: "#202020", accent: "#ff2d55", shadow: "0 8px 28px #ff2d5522" }
    : { bg: "#f9f9fc", fg: "#222", card: "#fff", accent: "#ff2d55", shadow: "0 8px 20px #2222" };

  const filteredFilms = films.filter(
    item => item.title.toLowerCase().includes(search.toLowerCase())
  );
  const filteredGames = games.filter(
    item => item.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (item) => {
    setFavorites(favs => {
      const exists = favs.some(x => x.title === item.title && x.type === item.type);
      if (exists) {
        return favs.filter(x => !(x.title === item.title && x.type === item.type));
      } else {
        return [...favs, item];
      }
    });
  };

  return (
    <div style={{
      background: colors.bg,
      color: colors.fg,
      minHeight: "100vh",
      boxSizing: "border-box",
      width: "100vw",
      overflowX: "hidden",
      margin: 0,
      padding: 0
    }}>
      {/* --- Слайдер --- */}
      <FeaturedSlider theme={theme} />

      {/* --- КОМПАКТНЫЙ HEADER БЕЗ ЗАЗОРА --- */}
      <header style={{
        background: colors.card,
        boxShadow: "0 2px 12px #0004",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 16px",
        width: "100vw",
        minHeight: 44,
        position: "relative",
        zIndex: 10,
        boxSizing: "border-box"
      }}>
        <div style={{
          fontWeight: 900,
          fontSize: 22,
          letterSpacing: 1,
          color: colors.accent,
          flexShrink: 0
        }}>
          CyberCatalog
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <input
            placeholder="Поиск фильмов и игр..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: "5px 9px",
              fontSize: 14,
              borderRadius: 4,
              border: `2px solid ${colors.accent}`,
              background: colors.bg,
              color: colors.fg,
              marginRight: 7,
              outline: "none",
              width: 160,
              transition: "0.2s"
            }}
          />
          <button onClick={() => setTheme(theme === "night" ? "day" : "night")}
            style={{
              background: colors.accent,
              color: "#fff",
              border: "none",
              padding: "6px 11px",
              borderRadius: "4px",
              fontWeight: "600",
              boxShadow: colors.shadow,
              cursor: "pointer",
              fontSize: 13
            }}>
            {theme === "night" ? "Дневная" : "Ночная"}
          </button>
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            background: "#666",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 900,
            marginLeft: 7
          }}>
            <span>👤</span>
          </div>
        </div>
      </header>

      {/* --- MAIN --- */}
      <main style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "52px 12px 24px",
        boxSizing: "border-box"
      }}>
        {/* --- МОИ ИЗБРАННЫЕ --- */}
        {favorites.length > 0 && (
          <>
            <h1 style={{
              fontSize: 30, color: colors.accent, fontWeight: 900, marginBottom: 4
            }}>Мои избранные</h1>
            <div style={{
              display: "flex", flexWrap: "wrap", gap: "24px 14px", justifyContent: "center", marginBottom: 26
            }}>
              {favorites.map((item, i) => (
                <Card
                  key={item.title + item.type}
                  item={item}
                  accent={colors.accent}
                  theme={theme}
                  isFavorite
                  onToggleFavorite={() => toggleFavorite(item)}
                />
              ))}
            </div>
          </>
        )}

        {/* --- ФИЛЬМЫ --- */}
        <h1 style={{ fontSize: 25, color: colors.accent, fontWeight: 800, marginBottom: 8 }}>Лучшие фильмы</h1>
        <div style={{
          display: "flex", flexWrap: "wrap", gap: "24px 14px", justifyContent: "center"
        }}>
          {filteredFilms.map((item, i) => (
            <Card
              key={item.title}
              item={item}
              accent={colors.accent}
              theme={theme}
              isFavorite={favorites.some(f => f.title === item.title && f.type === item.type)}
              onToggleFavorite={() => toggleFavorite(item)}
            />
          ))}
        </div>

        {/* --- ИГРЫ --- */}
        <h1 style={{ fontSize: 25, color: colors.accent, fontWeight: 800, margin: "32px 0 8px" }}>Лучшие игры</h1>
        <div style={{
          display: "flex", flexWrap: "wrap", gap: "24px 14px", justifyContent: "center"
        }}>
          {filteredGames.map((item, i) => (
            <Card
              key={item.title}
              item={item}
              accent={colors.accent}
              theme={theme}
              isFavorite={favorites.some(f => f.title === item.title && f.type === item.type)}
              onToggleFavorite={() => toggleFavorite(item)}
            />
          ))}
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer style={{
        marginTop: 36, color: theme === "night" ? "#ff2d55" : "#94131c",
        textAlign: "center", padding: "20px", fontSize: 15
      }}>
        © 2025 CyberCatalog. Сделано с любовью к играм и кино!
      </footer>
    </div>
  );
}
