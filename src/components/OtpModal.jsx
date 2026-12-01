import { useState, useRef, useEffect } from "react";
import axios from "axios";
import API from "../config/api";
import { saveVerifiedEmail } from "../utils/otpHelper";
import "../styles/otpModal.css";

export default function OtpModal({ isOpen, email, onClose, onVerified }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(60);

  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];

  // Resend Timer Countdown
  useEffect(() => {
    let timer;
    if (isOpen && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, resendTimer]);

  // Focus first input on open
  useEffect(() => {
    if (isOpen) {
      setDigits(["", "", "", "", "", ""]);
      setError("");
      setResendTimer(60);
      setTimeout(() => {
        if (inputRefs[0].current) {
          inputRefs[0].current.focus();
        }
      }, 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    // Handle pasting multi-character string
    if (value.length > 1) {
      const pasted = value.slice(0, 6).split("");
      for (let i = 0; i < 6; i++) {
        newDigits[i] = pasted[i] || "";
      }
      setDigits(newDigits);
      const nextIndex = Math.min(pasted.length, 5);
      if (inputRefs[nextIndex].current) {
        inputRefs[nextIndex].current.focus();
      }
      return;
    }

    newDigits[index] = value;
    setDigits(newDigits);
    setError("");

    // Move to next input automatically
    if (value !== "" && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();

    const otpCode = digits.join("");
    if (otpCode.length < 6) {
      setError("Please enter the complete 6-digit OTP code.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${API}/verify-otp`, {
        email,
        otp: otpCode,
      });

      if (res.data.success) {
        saveVerifiedEmail(email, res.data.verificationToken);
        onVerified(email, res.data.verificationToken);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message || "Invalid OTP code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0 || resending) return;

    setResending(true);
    setError("");

    try {
      await axios.post(`${API}/send-otp`, { email });
      setResendTimer(60);
      setDigits(["", "", "", "", "", ""]);
      if (inputRefs[0].current) {
        inputRefs[0].current.focus();
      }
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to resend OTP. Try again."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="otp-modal-overlay" onClick={onClose}>
      <div className="otp-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="otp-close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="otp-icon-wrapper">✉</div>

        <h3 className="otp-modal-title">Verify Email Address</h3>
        <p className="otp-modal-subtitle">
          We sent a 6-digit verification code to <br />
          <span className="otp-email-highlight">{email}</span>
        </p>

        <form onSubmit={handleVerify}>
          <div className="otp-inputs-container">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={inputRefs[idx]}
                type="text"
                maxLength={6}
                inputMode="numeric"
                className="otp-digit-input"
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
              />
            ))}
          </div>

          {error && <div className="otp-error-msg">{error}</div>}

          <button
            type="submit"
            className="otp-submit-btn"
            disabled={loading || digits.join("").length < 6}
          >
            {loading ? <span className="otp-loader" /> : "Verify Code →"}
          </button>
        </form>

        <div className="otp-resend-wrapper">
          Didn't receive the code?{" "}
          <button
            className="otp-resend-btn"
            onClick={handleResend}
            disabled={resendTimer > 0 || resending}
          >
            {resending
              ? "Sending..."
              : resendTimer > 0
              ? `Resend in ${resendTimer}s`
              : "Resend Code"}
          </button>
        </div>
      </div>
    </div>
  );
}
