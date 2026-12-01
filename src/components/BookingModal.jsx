import { useState } from "react";
import axios from "axios";
import "../styles/bookingModal.css";
import API from "../config/api";
import OtpModal from "./OtpModal";
import { clearVerifiedEmail, getVerificationToken, isEmailVerified } from "../utils/otpHelper";

export default function BookingModal({ open, onClose }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    datetime: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const isVerified = isEmailVerified(form.email);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const sendBookingRequest = async (overrideToken) => {
    setLoading(true);
    setError("");

    const verificationToken = overrideToken || getVerificationToken(form.email);

    try {
      await axios.post(`${API}/booking`, { ...form, verificationToken });

      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2500);

      setForm({
        name: "",
        email: "",
        phone: "",
        datetime: "",
        message: ""
      });

    } catch (err) {
      setLoading(false);
      if (err?.response?.status === 401) {
        clearVerifiedEmail(form.email);
        setSendingOtp(true);
        try {
          await axios.post(`${API}/send-otp`, { email: form.email.trim() });
          setShowOtpModal(true);
        } catch (otpErr) {
          setError(otpErr?.response?.data?.message || "Please verify your email to continue.");
        } finally {
          setSendingOtp(false);
        }
        return;
      }
      setError(err?.response?.data?.message || "Something went wrong. Try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.datetime) {
      setError("Please fill out all required fields.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Phone number must be exactly 10 numeric digits.");
      return;
    }

    if (isVerified) {
      sendBookingRequest();
    } else {
      setSendingOtp(true);
      try {
        await axios.post(`${API}/send-otp`, { email: form.email.trim() });
        setSendingOtp(false);
        setShowOtpModal(true);
      } catch (err) {
        setSendingOtp(false);
        setError(
          err?.response?.data?.message || "Failed to send verification code. Check email."
        );
      }
    }
  };

  const handleOtpVerified = (_email, verificationToken) => {
    setShowOtpModal(false);
    sendBookingRequest(verificationToken);
  };

  return (
    <>
      <div className="booking-overlay" onClick={onClose}>
        <div className="booking-modal" onClick={e => e.stopPropagation()}>

          {!success ? (
            <>
              <h2>Book Your Free Call</h2>

              <form className="booking-form" onSubmit={handleSubmit}>

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <div style={{ position: "relative" }}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  {form.email.trim().length > 3 && isVerified && (
                    <span style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "rgba(0, 255, 136, 0.15)",
                      border: "1px solid #00ff88",
                      color: "#00ff88",
                      fontSize: "11px",
                      fontWeight: "700",
                      padding: "2px 8px",
                      borderRadius: "12px"
                    }}>
                      ✓ Verified
                    </span>
                  )}
                </div>

                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  maxLength={10}
                  inputMode="numeric"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="datetime-local"
                  name="datetime"
                  value={form.datetime}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="message"
                  placeholder="Type your message..."
                  value={form.message}
                  onChange={handleChange}
                />

                {error && <p className="error-text">{error}</p>}

                <button type="submit" disabled={loading || sendingOtp}>
                  {loading || sendingOtp ? "Submitting..." : "Submit Booking →"}
                </button>

              </form>
            </>
          ) : (
            <div className="success-box">
              ✅ Booking Submitted!
              <p>We’ll contact you shortly.</p>
            </div>
          )}

          <span className="close-btn" onClick={onClose}>✕</span>

        </div>
      </div>

      <OtpModal
        isOpen={showOtpModal}
        email={form.email.trim()}
        onClose={() => setShowOtpModal(false)}
        onVerified={handleOtpVerified}
      />
    </>
  );
}
