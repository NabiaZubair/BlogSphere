
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import useCountdown from '../hooks/Countdown.js';
import { getErrorsMessage } from '../utils/errors.js';
import AuthCard from '../components/AuthCard';
import { useState } from 'react';

const SUBTITLES = {
  1: "Enter your email and we'll send you a code.",
  2: "Enter the 6-digit code from your email.",
  3: "Choose a new password.",
}

const ForgotPassword = () => {

  const navigate=useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [resetToken,setResetToken]=useState("");

  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useCountdown(0);

  const run = async (task) => {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      await task();
    } catch (err) {
      setError(getErrorsMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const sendCode =async (e) => {
    e.preventDefault();
    await run(async () => {
      await api.post("/auth/forget-password", { email });
      setStep(2);
      setCooldown(60);
      setInfo("If and account exist  for this email, a code has been sent.");
    })
  }

  const verify =async (e) => {
    e.preventDefault();
   await run(async () => {
      const { data } = await api.post("/auth/verify-otp", { email, otp });
      setResetToken(data.resetToken);
      setStep(3);
      setInfo("");
    })
  }
  const resetPassword =async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if(password.length<8){
      setError("password must be at least 8 characters.");
      return;
    }
    await run(async () => {
      await api.post("/auth/reset-password", {
        resetToken,
        newPassword: password,
      });
      navigate("/login", {
        replace: true,
        state: { messafe: "Password reset successfully. Please log in." },
      })
    })
  }
  return (
    <AuthCard
      title="Forgot password"
      subtitle={SUBTITLES[step]}
      footer={<Link to="/login"> Back to Login</Link>}
    >
      {error && <div>{error}</div>}
      {info && <div>{info}</div>}
      {step === 1 && (
        <form onSubmit={sendCode} className="flex flex-col">
          <label className="flex flex-col">
            Email
            <input
            className="border border-gray-400 rounded px-2 py-2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Sending..." : "Send code"}
          </button>
        </form>
      )}
      {step === 2 && (
        <>
          <form onSubmit={verify}>
            <label  className="flex flex-col">
              Code
              <input  className="border border-gray-400 rounded px-2 py-2"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                inputMode="numeric"
                maxLength={6}
                autoComplete="one-time-code"
                placeholder="123456"
                required
              />
            </label>
            <button type="submit" disabled={loading || otp.length !== 6}  className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? "Checking..." : "Verify code"}
            </button>
          </form>
          <div>
            Didn't get it?{" "}
            <button type="button" onClick={sendCode} disabled={cooldown > 0 || loading}  className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
            
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
            </button>
          </div>
        </>
      )}
      {step === 3 && (
        <form onSubmit={resetPassword}>
          <label  className="flex flex-col">
            New password
            <input  className="border border-gray-400 rounded px-2 py-2"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <span>At least 8 characters</span>
          </label>
          <label  className="flex flex-col">
            Confirm password
            <input  className="border border-gray-400 rounded px-2 py-2"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              required
            />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Saving...." : "Reset password"}
          </button>

        </form>
      )}

    </AuthCard>
  )
}

export default ForgotPassword
