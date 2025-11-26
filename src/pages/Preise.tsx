import React from "react";

const PreisePage: React.FC = () => {
  const isDark = false;
  const currentTheme = {
    background: "#fff",
    textColor: "#000",
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap", // will wrap on smaller screens
    justifyContent: "center",
    padding: "1rem",
  };

  const cardStyle: React.CSSProperties = {
    background: currentTheme.background,
    color: currentTheme.textColor,
    borderRadius: "12px",
    padding: "2rem",
    flex: "1 1 300px", // min width 300px, growable
    maxWidth: "400px",
    boxShadow: isDark
      ? "0 4px 12px rgba(0,0,0,0.6)"
      : "0 4px 12px rgba(0,0,0,0.15)",
    border: `1px solid ${isDark ? "#555" : "#ddd"}`,
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "default",
  };

  const cardHover = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.transform = "scale(1.03)";
    (e.currentTarget as HTMLDivElement).style.boxShadow =
      "0 8px 20px rgba(0,0,0,0.3)";
  };

  const cardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
    (e.currentTarget as HTMLDivElement).style.boxShadow = isDark
      ? "0 4px 12px rgba(0,0,0,0.6)"
      : "0 4px 12px rgba(0,0,0,0.15)";
  };

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: currentTheme.textColor,
        }}
      >
        Unsere Preise
      </h1>

      <div style={containerStyle}>
        {/* Normal People */}
        <div
          style={cardStyle}
          onMouseEnter={cardHover}
          onMouseLeave={cardLeave}
        >
          <h2>Normal</h2>
          <ul style={{ paddingLeft: "1.2rem" }}>
            <li>Führerstunde: 45 €</li>
            <li>Theorieblock: 200 €</li>
            <li>Prüfung: 100 €</li>
            <li>Gesamtpaket: 1200 €</li>
          </ul>
        </div>

        {/* Family & Friends */}
        <div
          style={cardStyle}
          onMouseEnter={cardHover}
          onMouseLeave={cardLeave}
        >
          <h2>Family & Friends</h2>
          <ul style={{ paddingLeft: "1.2rem" }}>
            <li>Führerstunde: 40 €</li>
            <li>Theorieblock: 180 €</li>
            <li>Prüfung: 90 €</li>
            <li>Gesamtpaket: 1100 €</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PreisePage;
