import "../styles/testimonials.css";

export default function Testimonials() {
  const data = [
    {
      img: "/logos/logo16.webp",
      text: "We partnered with Editiv to create a new social media presence. Their strategy and execution were flawless from start to finish.",
      name: "Debasish Datta",
      role: "Founder, Chemistry Classes With Datta",
    },
    {
      img: "/logos/logo18.webp",
      text: "Editiv helped us scale content with incredible creativity and consistency. The engagement results were beyond expectations.",
      name: "Diptanil Deb",
      role: "Founder, Deb Pharma",
    },
    {
      img: "/logos/logo4.webp",
      text: "Working with Editiv was a game changer. Their production quality and growth strategies delivered massive results.",
      name: "Debabrata Paul",
      role: "Store Franchise Owner",
    },
  ];

  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">
        Hear from our <span>Happy Clients</span>
      </h2>

      <div className="testimonial-grid">
        {data.map((item, i) => (
          <div className="testimonial-card-wrap" key={i}>
            <div className="testimonial-glow" />

            <div className="testimonial-card">
              <img
                src={item.img}
                alt={`${item.name} — ${item.role}`}
                className="client-img"
                loading="lazy"
                decoding="async"
              />

              <div className="quote">//</div>

              <div className="testimonial-text">
                {item.text}
              </div>

              <div className="divider" />

              <h4>{item.name}</h4>
              <p>{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
