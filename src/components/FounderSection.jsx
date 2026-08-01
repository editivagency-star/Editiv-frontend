import { useState } from "react";
import "../styles/founderSection.css";
import { FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
import API from "../config/api";
import axios from "axios";
import OtpModal from "./OtpModal";
import { isEmailVerified } from "../utils/otpHelper";


export default function FounderSection() {

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | sending_otp | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);

  const isVerified = isEmailVerified(form.email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      // Only digits (0-9) and max 10 digits allowed
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const sendBookingRequest = async () => {
    setStatus("loading");
    setErrorMsg("");

    try {
      await axios.post(`${API}/booking`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err?.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    // Validate phone number: must be exactly 10 digits
    if (!/^\d{10}$/.test(form.phone)) {
      setErrorMsg("Phone number must be exactly 10 numeric digits.");
      return;
    }

    // Check if email is already verified in browser storage
    if (isVerified) {
      sendBookingRequest();
    } else {
      // Send OTP to unverified email address
      setStatus("sending_otp");
      try {
        await axios.post(`${API}/send-otp`, { email: form.email.trim() });
        setStatus("idle");
        setShowOtpModal(true);
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err?.response?.data?.message || "Failed to send verification code. Please check your email."
        );
      }
    }
  };

  const handleOtpVerified = () => {
    setShowOtpModal(false);
    sendBookingRequest();
  };

  return (
    <section className="founder-section">

      <div className="founder-wrapper">

        {/* IMAGE */}
        <div className="founder-image-stack">

          <img
            src="/founder.png?v=2"
            alt="Parthiv Chakraborty"
            className="founder-img"
          />

        </div>

        {/* CONTENT */}
        <div className="founder-content">

          <p className="founder-small">Meet The Founder</p>

          <h2 className="neon-text" style={{ display: 'inline-block' }}>Parthiv Chakraborty</h2>
          <br /><br />
          <p>
            As an entrepreneur and visionary content strategist, Parthiv has dedicated his career to mastering the art of high-retention digital media. He understands that modern brand growth isn't just about fleeting views—it's about engineering viral momentum and building highly dedicated loyal communities.
          </p>

          <p>
            Having personally developed growth strategies that have amassed millions of views across Instagram and YouTube, Parthiv leads the EditIV team with a uniquely data-driven, creative-first methodology.
          </p>

          <p>
            His mission is clear: to help ambitious visionaries and businesses unlock exponential growth through elite video editing, dominant social positioning, and relentless creative execution.
          </p>

          <div className="founder-socials" style={{ display: 'flex', gap: '22px', marginTop: '30px' }}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontSize: '22px', opacity: '0.7', transition: 'all 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = '#00ff88'; e.currentTarget.style.opacity = '1'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.opacity = '0.7'; }}>
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontSize: '22px', opacity: '0.7', transition: 'all 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = '#00ff88'; e.currentTarget.style.opacity = '1'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.opacity = '0.7'; }}>
              <FaLinkedinIn />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontSize: '22px', opacity: '0.7', transition: 'all 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = '#00ff88'; e.currentTarget.style.opacity = '1'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.opacity = '0.7'; }}>
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      {/* ================= CONTACT FORM SECTION ================= */}

      <div className="contact-footer-box">

        <p className="contact-small">CONTACT US</p>

        <h2 className="contact-title">Let's connect</h2>

        <div className="contact-buttons">

          <a href="#" className="contact-btn primary">
            Book Call
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            className="contact-btn secondary"
          >
            Chat On Whatsapp
          </a>

        </div>

        {/* ── FORM ── */}
        <div className="cf-form-wrapper">

          <div className="cf-form-label">Send us a message</div>

          {status === "success" ? (

            <div className="cf-success">
              <div className="cf-success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>We've received your message and sent a confirmation to your email. We'll be in touch within 24 hours.</p>
              <button className="cf-send-again" onClick={() => setStatus("idle")}>Send another message</button>
            </div>

          ) : (

            <form className="cf-form" onSubmit={handleSubmit} noValidate>

              <div className="cf-row">

                <div className="cf-field">
                  <label htmlFor="cf-name">Full Name</label>
                  <input
                    id="cf-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="cf-field">
                  <div className="cf-email-label-row">
                    <label htmlFor="cf-email">Email Address</label>
                    {form.email.trim().length > 3 && isVerified && (
                      <span className="cf-verified-badge">✓ Verified</span>
                    )}
                  </div>
                  <input
                    id="cf-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="cf-field">
                <label htmlFor="cf-phone">Phone Number</label>
                <input
                  id="cf-phone"
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  maxLength={10}
                  inputMode="numeric"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="cf-field">
                <label htmlFor="cf-message">Your Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project or what you need help with..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {status === "error" && (
                <p className="cf-error">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="cf-submit"
                disabled={status === "loading" || status === "sending_otp"}
              >
                {status === "loading" || status === "sending_otp" ? (
                  <span className="cf-spinner" />
                ) : (
                  "Send Message →"
                )}
              </button>

            </form>

          )}

        </div>

        {/* OTP Verification Modal */}
        <OtpModal
          isOpen={showOtpModal}
          email={form.email.trim()}
          onClose={() => setShowOtpModal(false)}
          onVerified={handleOtpVerified}
        />

        {/* ── FOOTER STRIP ── */}
        <div className="footer-strip">

          <div className="social-icons">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>

          <p className="footer-copy">
            Editiv © {new Date().getFullYear()}. All Rights Reserved.
          </p>

        </div>

      </div>

    </section>
  );
}
