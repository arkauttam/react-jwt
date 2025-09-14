import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { resendOtp, signup, verifyOtp } from "../auth/api/authApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";

export default function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [step, setStep] = useState("register");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    password2: "",
    otp: "",
    address: "",
    pin_code: "",
  });
  const [countdown, setCountdown] = useState(300);
  const [resendAvailable, setResendAvailable] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    let timer;
    if (step === "otp" && countdown > 0) {
      timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    } else if (step === "otp" && countdown === 0) {
      setResendAvailable(true);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        mobile_no: form.mobile,
        password: form.password,
        password2: form.password2,
        address: form.address,
        pin_code: form.pin_code,
      };
      await signup(payload);
      setStep("otp");
      setCountdown(300);
      setResendAvailable(false);
    } catch (err) {
      console.error("Signup failed:", err);
      setError("Signup failed. Please try again.");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await verifyOtp({ email: form.email, otp: form.otp });

      dispatch(setCredentials({ access: res.access, user: res.user || null }));

      navigate("/about");
    } catch (err) {
      console.error("OTP verification failed:", err);
      setError("OTP verification failed.");
    }
  };

  // resend OTP
  const handleResend = async () => {
    try {
      await resendOtp({ email: form.email });
      setCountdown(300);
      setResendAvailable(false);
    } catch (err) {
      console.error("Resend OTP failed:", err);
      setError("Could not resend OTP.");
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="container">
      {step === "register" ? (
        <form onSubmit={handleRegister} className="signup-form">
          <h2>Create Account</h2>
          {error && <p className="error">{error}</p>}

          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="mobile"
            placeholder="Mobile"
            value={form.mobile}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password2"
            placeholder="Confirm Password"
            value={form.password2}
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />
          <input
            name="pin_code"
            placeholder="Pin Code"
            value={form.pin_code}
            onChange={handleChange}
          />
          <button type="submit" className="btn">
            Sign Up
          </button>
          <Link to="/login" className="link">
            Already have an account? Login
          </Link>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="signup-form">
          <h2>Verify OTP</h2>
          {error && <p className="error">{error}</p>}
          <p>Enter the OTP sent to your email ({form.email})</p>
          <input
            name="otp"
            placeholder="OTP"
            value={form.otp}
            onChange={handleChange}
          />
          <button type="submit" className="btn">
            Verify
          </button>

          <div className="otp-footer">
            <span>Time remaining: {formatTime(countdown)}</span>
            <button
              type="button"
              className="btn"
              onClick={handleResend}
              disabled={!resendAvailable}
            >
              Resend OTP
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
