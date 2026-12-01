import { SOCIAL_LINKS } from "../config/siteConfig";
import "../styles/instagram.css";

export default function InstagramSection() {
  const openInstagram = () => {
    window.open(SOCIAL_LINKS.instagram, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="insta-section" id="reels">
      {/* LEFT STACKED REEL CARD */}
      <div
        className="insta-preview"
        onClick={openInstagram}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openInstagram();
          }
        }}
        aria-label="Open Editiv Agency Instagram Page"
      >
        <div className="insta-layer back" />
        <div className="insta-layer mid" />

        <div className="insta-layer front">
          <img src="/editiv-reel.jpg?v=1" alt="Editiv Agency Instagram Reels" loading="lazy" decoding="async" />
          <div className="play-btn">▶</div>
        </div>
      </div>

      {/* RIGHT TEXT CONTENT */}
      <div className="insta-content">
        <span className="insta-kicker">REELS / WORK SHOWCASE</span>

        <h2 className="insta-title">
          See <span className="insta-neon">Creativity</span> in Motion
        </h2>

        <p className="insta-desc">
          Our Instagram reels are more than content — they&apos;re proof of work.
          Explore our edits, designs, and campaigns that bring brands to life.
        </p>

        <p className="insta-hook">
          <span>Watch</span> <span className="dot">•</span>
          <span>Engage</span> <span className="dot">•</span>
          <span>Get Inspired</span>
        </p>

        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="insta-btn"
          style={{ textDecoration: "none" }}
        >
          Explore Reels <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}
