import "../styles/logoslider.css";

const logos = [
  { src: "/logos/logo1.webp", name: "Editiv client partner 1" },
  { src: "/logos/logo2.webp", name: "Editiv client partner 2" },
  { src: "/logos/logo3.webp", name: "Editiv client partner 3" },
  { src: "/logos/logo4.webp", name: "Editiv client partner 4" },
  { src: "/logos/logo5.webp", name: "Editiv client partner 5" },
  { src: "/logos/logo6.webp", name: "Editiv client partner 6" },
  { src: "/logos/logo7.webp", name: "Editiv client partner 7" },
  { src: "/logos/logo8.webp", name: "Editiv client partner 8" },
  { src: "/logos/logo9.webp", name: "Editiv client partner 9" },
  { src: "/logos/logo10.webp", name: "Editiv client partner 10" },
  { src: "/logos/logo11.webp", name: "Editiv client partner 11" },
  { src: "/logos/logo12.webp", name: "Editiv client partner 12" },
  { src: "/logos/logo13.webp", name: "Editiv client partner 13" },
  { src: "/logos/logo14.webp", name: "Medicus Group of Institutions" },
  { src: "/logos/logo15.webp", name: "Editiv client partner 15", large: true },
  { src: "/logos/logo16.webp", name: "Chemistry Classes With Datta", large: true },
  { src: "/logos/logo17.webp", name: "MemoHack", large: true },
  { src: "/logos/logo18.webp", name: "Deb Pharma" },
  { src: "/logos/logo19.webp", name: "Editiv client partner 19" },
  { src: "/logos/logo20.webp", name: "Editiv client partner 20" },
];

export default function LogoSlider() {
  const repeated = [...logos, ...logos];

  return (
    <section className="logo-wrapper">
      <h2>
        Brands That <span className="neon-text">Trust Us</span>
      </h2>

      <div className="logo-slider">
        <div className="logo-track">
          {repeated.map((logo, i) => {
            const isDuplicate = i >= logos.length;
            return (
              <img
                key={i}
                src={logo.src}
                alt={isDuplicate ? "" : logo.name}
                aria-hidden={isDuplicate ? "true" : undefined}
                loading="lazy"
                decoding="async"
                className={logo.large ? "logo-lg" : ""}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
