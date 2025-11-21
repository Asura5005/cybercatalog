// src/components/Card.jsx
export default function Card({ item, accent, theme, isFavorite, onToggleFavorite }) {
    return (
      <div
        style={{
          background: theme === "night" ? "#222" : "#fff",
          borderRadius: 18,
          boxShadow: `0 8px 24px ${accent}22`,
          padding: "30px 20px 16px",
          minWidth: 240,
          maxWidth: 310,
          margin: "0 auto",
          border: `2px solid transparent`,
          position: "relative",
          transition: "transform 0.18s, box-shadow 0.18s",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "scale(1.06)";
          e.currentTarget.style.boxShadow = `0 12px 40px ${accent}60`;
          e.currentTarget.style.border = `2px solid ${accent}`;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = `0 8px 24px ${accent}22`;
          e.currentTarget.style.border = "2px solid transparent";
        }}>
        {/* Сердечко для избранного */}
        <span
          onClick={e => {
            e.stopPropagation();
            onToggleFavorite && onToggleFavorite();
          }}
          style={{
            position: "absolute",
            top: 12,
            left: 15,
            fontSize: 26,
            color: isFavorite ? accent : "#bbb",
            cursor: "pointer",
            userSelect: "none",
            filter: isFavorite ? "drop-shadow(0 2px 8px #ff2d5520)" : "none"
          }}
          title={isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
        >
          {isFavorite ? "♥" : "♡"}
        </span>
        <img src={item.img} alt={item.title}
          style={{
            width: "100%",
            borderRadius: "14px",
            marginBottom: 16,
            boxShadow: `0 2px 12px ${accent}20`
          }}
        />
        <h2 style={{
          color: accent, fontWeight: 900, fontSize: 19, margin: "8px 0"
        }}>{item.title}</h2>
        <span style={{
          background: accent,
          color: "#fff",
          fontWeight: 700,
          borderRadius: 4,
          padding: "3px 10px",
          fontSize: 13,
          position: "absolute",
          right: 17,
          top: 26,
          opacity: 0.83
        }}>
          {item.type === "film" ? "ФИЛЬМ" : "ИГРА"}
        </span>
        <p style={{
          fontSize: 14, margin: "12px 0", color: theme === "night" ? "#bbb" : "#333"
        }}>{item.desc}</p>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", margin: "10px 0"
        }}>
          <span style={{ color: accent, fontWeight: 800, fontSize: 15 }}>Metacritic: {item.meta}</span>
          <a href={item.trailer} target="_blank" rel="noopener noreferrer"
            style={{
              background: accent, color: "#fff", padding: "5px 11px", borderRadius: 5,
              fontWeight: 700, textDecoration: "none"
            }}>
            Трейлер
          </a>
        </div>
      </div>
    );
  }
  