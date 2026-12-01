import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/founderSection.css";
import { FaYoutube, FaInstagram, FaFacebookF, FaWhatsapp, FaGoogle } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import API from "../config/api";
import axios from "axios";
import OtpModal from "./OtpModal";
import BookingModal from "./BookingModal";
import { clearVerifiedEmail, getVerificationToken, isEmailVerified } from "../utils/otpHelper";
import { SOCIAL_LINKS } from "../config/siteConfig";

export default function FounderSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | sending_otp | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const isVerified = isEmailVerified(form.email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const sendBookingRequest = async (overrideToken) => {
    setStatus("loading");
    setErrorMsg("");

    const verificationToken = overrideToken || getVerificationToken(form.email);

    try {
      await axios.post(`${API}/booking`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        verificationToken,
      });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      if (err?.response?.status === 401) {
        clearVerifiedEmail(form.email);
        setStatus("sending_otp");
        try {
          await axios.post(`${API}/send-otp`, { email: form.email.trim() });
          setStatus("idle");
          setShowOtpModal(true);
        } catch (otpErr) {
          setStatus("error");
          setErrorMsg(otpErr?.response?.data?.message || "Please verify your email to continue.");
        }
        return;
      }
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

    if (!/^\d{10}$/.test(form.phone)) {
      setErrorMsg("Phone number must be exactly 10 numeric digits.");
      return;
    }

    if (isVerified) {
      sendBookingRequest();
    } else {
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

  const handleOtpVerified = (_email, verificationToken) => {
    setShowOtpModal(false);
    sendBookingRequest(verificationToken);
  };

  return (
    <section className="founder-section">
      <div className="founder-wrapper">
        {/* IMAGE */}
        <div className="founder-image-stack">
          <img
            src="/founder.webp"
            alt="Parthiv Chakraborty — Founder of Editiv Agency"
            className="founder-img"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* CONTENT */}
        <div className="founder-content">
          <p className="founder-small">Meet The Founder</p>

          <h2 className="neon-text" style={{ display: "inline-block" }}>Parthiv Chakraborty</h2>
          <br /><br />
          <p>
            As an entrepreneur and visionary content strategist, Parthiv has dedicated his career to mastering the art of high-retention digital media. He understands that modern brand growth isn&apos;t just about fleeting views—it&apos;s about engineering viral momentum and building highly dedicated loyal communities.
          </p>

          <p>
            Having personally developed growth strategies that have amassed millions of views across Instagram and YouTube, Parthiv leads the Editiv team with a uniquely data-driven, creative-first methodology.
          </p>

          <p>
            His mission is clear: to help ambitious visionaries and businesses unlock exponential growth through elite video editing, dominant social positioning, and relentless creative execution.
          </p>

          <div className="founder-socials" style={{ display: "flex", gap: "22px", marginTop: "30px" }}>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Editiv Agency on Instagram" className="founder-social-link">
              <FaInstagram />
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Editiv Agency on YouTube" className="founder-social-link">
              <FaYoutube />
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="Editiv Agency on X" className="founder-social-link">
              <FaXTwitter />
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Editiv Agency on Facebook" className="founder-social-link">
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      {/* ================= CONTACT FORM SECTION ================= */}
      <div className="contact-footer-box">
        <p className="contact-small">CONTACT US</p>

        <h2 className="contact-title">Let&apos;s connect</h2>

        <div className="contact-buttons">
          <button
            type="button"
            className="contact-btn primary"
            onClick={() => setShowBookingModal(true)}
          >
            Book Call
          </button>

          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn secondary"
          >
            Chat On WhatsApp
          </a>
        </div>

        {/* ── FORM ── */}
        <div className="cf-form-wrapper">
          <div className="cf-form-label">Send us a message</div>

          {status === "success" ? (
            <div className="cf-success">
              <div className="cf-success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>We&apos;ve received your message and sent a confirmation to your email. We&apos;ll be in touch within 24 hours.</p>
              <button type="button" className="cf-send-again" onClick={() => setStatus("idle")}>Send another message</button>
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

        {/* Book Call Modal */}
        <BookingModal
          open={showBookingModal}
          onClose={() => setShowBookingModal(false)}
        />

        {/* ── FOOTER STRIP ── */}
        <footer className="footer-strip">
          <div className="social-icons">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <FaXTwitter />
            </a>
            <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href={SOCIAL_LINKS.gmb} target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile">
              <FaGoogle />
            </a>
          </div>

          <div className="footer-bottom-row">
            <p className="footer-copy">
              Editiv Agency © {new Date().getFullYear()}. All Rights Reserved.
            </p>
            <Link to="/client/login" className="footer-portal-link">
              Client Portal →
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}
