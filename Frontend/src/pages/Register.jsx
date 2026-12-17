import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import {getErrorsMessage} from "../utils/errors.js";
import AuthCard from '../components/AuthCard.jsx';

const Register = () => {
  const navigate=useNavigate();
  const [form,setForm]=useState({username:"",email:"",password:""});
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  const onChange=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const onSubmit=async(e)=>{
    e.preventDefault();
    setError("");
    setLoading(true);

    try{
      const {data}=await api.post("/auth/register",form)
      navigate("/verify-email",{
        state:{userId:data.userId,email:form.email,justSent:true}
      })
    }catch(err){
      setError(getErrorsMessage(err));
    }finally{
      setLoading(false); 
    }
    
  }
  return (
    <AuthCard title="Create account"
      subtitle="Join BlogSpher to write and save post."
      footer={
        <>Already have an account? <Link to="/login">Login</Link></>
      }>
      {error && <div>{error}</div>}
      <form onSubmit={onSubmit} className="flex flex-col">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Username
          <input  className=" w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 ring-2 ring-purple-100"
            name="username"
            value={form.username}
            onChange={onChange}
            autoComplete="username"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Email
          <input className=" w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 ring-2 ring-purple-100"
          type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            autoComplete="email"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Password
          <input  className=" w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 ring-2 ring-purple-100"
          type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            autoComplete="password"
            minLength={8}
            required
          />
         
        </label>
        <button  disabled={loading} className="w-full rounded-lg bg-purple-600 mt-4 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
          {loading?"Creating account...":"Create account"}
        </button>
      </form>


    </AuthCard>

  )
}

export default Register
