import { useState } from "react"
import { Link, Navigate, useLocation } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";
import useCountdown from "../hooks/Countdown";
import { getErrorsMessage } from "../utils/errors.js";
import AuthCard from "../components/AuthCard.jsx";

const VerifyEmail = () => {
  const { state } = useLocation();
  const { handleAuthSuccess } = useAuth();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useCountdown(state?.justSent ? 60 : 0);

  if (!state?.userId) return <Navigate to="/login" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/email-verify", {
        userId: state.userId,
        otp,
      });
      handleAuthSuccess(data);
    } catch (err) {
      setError(getErrorsMessage(err));
      setLoading(false);
    }
  }

  const resend = async () => {
    setError("");
    setInfo("");
    try {
      await api.post("/auth/resend-otp", { userId: state.userId });
      setInfo("A new code was sent to your email.");
      setCooldown(60)
    } catch (err) {
      setError(getErrorsMessage(err));
      if (err.response?.status === 429) setCooldown(60);
    }
  }
  return (
    <AuthCard
      title="Verify your email"
      subtitle={`We senta a 6-digit code to ${state.email}. It expires in 10 minutes.`}
      footer={
      <>
      Already Verified?<Link to="/login"></Link>
      </>
    }
    >
      {error && <div>{error}</div>}
      {info && <div>{info}</div>}
      <form onSubmit={onSubmit}>
        <label>
          Verification code
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            inputMode="numeric"
            maxLength={6}
            autoComplete="one-time-code"
            placeholder="123456"
            required />
        </label>
        <button disabled={loading ||otp.length !==6}>
          {loading?"Verifying....":"Verify email"}
        </button>
      </form>
      <div>
        Didn't get it?{" "}
        <button onClick={resend} disabled={cooldown>0}>
          {cooldown >0?`Resend in ${cooldown}s`:"Resend code"}
        </button>
      </div>

    </AuthCard>
  )
}

export default VerifyEmail
