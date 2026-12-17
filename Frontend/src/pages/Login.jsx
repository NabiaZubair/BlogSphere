import React from 'react'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import { getErrorsMessage } from '../utils/errors';
import AuthCard from '../components/AuthCard';
import { useState } from 'react';


const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const notice = location.state?.message;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      if (err.response?.status === 403 && err.response.data?.userId) {
        navigate("/verify-email", {
          state: { userId: err.response.data.userId, email },
        })
        return;
      }
      setError(getErrorsMessage(err));
      setLoading(false);
    }
  };
  return (
    <AuthCard
      title="welcome Back"
      subtitle="Log in to you account."
      footer={
        <>
          New here <Link to="/register">Create and Acount</Link>
        </>
      }
    >
      {notice && <div>{notice}</div>}
      {error && <div>{error}</div>}
      <form onSubmit={onSubmit} className="flex flex-col">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Email
          <input className=" w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 ring-2 ring-purple-100"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Password

          <input className=" w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 ring-2 ring-purple-100"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <Link to="/forgot-password">
            Forgot password?
          </Link>
        </label>
        <button disabled={loading} className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? "Logging in ....." : "Log in"}
        </button>
      </form>
    </AuthCard>
  )
}

export default Login
