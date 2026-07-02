import type { CSSProperties, ReactNode } from "react";

const AUTH_FONTS =
  "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap";

export function authHeadLinks() {
  return [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    { rel: "stylesheet", href: AUTH_FONTS },
  ];
}

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div style={pageStyle}>
      <div style={glowStyle} aria-hidden />
      <div style={cardStyle}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={logoMarkStyle}>Z</div>
          <h1 style={brandStyle}>AUREUM</h1>
          <p style={taglineStyle}>Project Zenith · Global Personal Finance</p>
          <h2 style={titleStyle}>{title}</h2>
          <p style={subtitleStyle}>{subtitle}</p>
        </div>
        {children}
        <p style={footerStyle}>
          Trusted by organizations across 18+ countries · Bank-grade encryption
        </p>
      </div>
    </div>
  );
}

export const inputStyle: CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(0,0,0,0.35)",
  color: "#f5f2e8",
  fontSize: 14,
  fontFamily: "Outfit, system-ui, sans-serif",
  outline: "none",
};

export const labelStyle: CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "#b8b3a5",
  marginBottom: 6,
  fontWeight: 500,
};

export function msgStyle(color: string): CSSProperties {
  return {
    marginTop: 14,
    padding: "8px 12px",
    borderRadius: 8,
    background: `${color}1a`,
    color,
    fontSize: 12,
  };
}

export const primaryBtnStyle: CSSProperties = {
  width: "100%",
  marginTop: 18,
  padding: "12px 14px",
  borderRadius: 10,
  border: "none",
  background: "linear-gradient(135deg,#F5D061,#D4AF37)",
  color: "#0a0a0b",
  fontWeight: 700,
  fontSize: 14,
  fontFamily: "Outfit, system-ui, sans-serif",
  cursor: "pointer",
};

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  background: "#0a0a0b",
  color: "#f5f2e8",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  fontFamily: "Outfit, system-ui, sans-serif",
  position: "relative",
  overflow: "hidden",
};

const glowStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(ellipse 60% 50% at 80% -10%, rgba(212,175,55,0.18), transparent 55%), radial-gradient(ellipse 40% 40% at 10% 100%, rgba(212,175,55,0.08), transparent 60%)",
  pointerEvents: "none",
};

const cardStyle: CSSProperties = {
  width: "100%",
  maxWidth: 420,
  background: "rgba(22,22,25,0.88)",
  border: "1px solid rgba(212,175,55,0.28)",
  borderRadius: 18,
  padding: "36px 32px",
  backdropFilter: "blur(16px)",
  position: "relative",
  zIndex: 1,
  boxShadow: "0 24px 60px -20px rgba(0,0,0,0.6)",
};

const logoMarkStyle: CSSProperties = {
  width: 44,
  height: 44,
  borderRadius: 12,
  margin: "0 auto 12px",
  background: "linear-gradient(135deg,#F5D061,#B8860B)",
  display: "grid",
  placeItems: "center",
  color: "#0a0a0b",
  fontWeight: 800,
  fontFamily: "Syne, sans-serif",
  fontSize: 20,
  boxShadow: "0 4px 18px -4px rgba(212,175,55,0.5)",
};

const brandStyle: CSSProperties = {
  fontSize: 26,
  fontWeight: 800,
  margin: 0,
  fontFamily: "Syne, sans-serif",
  background: "linear-gradient(135deg,#F5D061,#D4AF37,#B8860B)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  letterSpacing: 2,
};

const taglineStyle: CSSProperties = {
  fontSize: 11,
  color: "#6e6a5e",
  margin: "6px 0 20px",
  letterSpacing: 0.5,
};

const titleStyle: CSSProperties = {
  fontSize: 18,
  fontWeight: 600,
  margin: "0 0 4px",
  fontFamily: "Syne, sans-serif",
};

const subtitleStyle: CSSProperties = {
  fontSize: 13,
  color: "#b8b3a5",
  margin: 0,
};

const footerStyle: CSSProperties = {
  textAlign: "center",
  fontSize: 11,
  color: "#6e6a5e",
  marginTop: 24,
  lineHeight: 1.5,
};
