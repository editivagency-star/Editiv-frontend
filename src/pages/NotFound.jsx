import { Link } from "react-router-dom";
import { usePageMeta } from "../utils/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found | Editiv Agency",
    noIndex: true,
  });

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 20px",
        background: "#000",
        color: "#fff",
      }}
    >
      <p style={{ color: "#43da15", letterSpacing: "3px", fontSize: "13px", fontWeight: 700, marginBottom: "12px" }}>
        ERROR 404
      </p>
      <h1 style={{ fontSize: "clamp(32px, 6vw, 56px)", margin: "0 0 14px", fontWeight: 800 }}>
        Page Not Found
      </h1>
      <p style={{ color: "#aaa", maxWidth: "440px", lineHeight: 1.6, marginBottom: "28px" }}>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          background: "#43da15",
          color: "#000",
          fontWeight: 700,
          padding: "12px 28px",
          borderRadius: "40px",
          textDecoration: "none",
        }}
      >
        ← Back to Home
      </Link>
    </main>
  );
}
