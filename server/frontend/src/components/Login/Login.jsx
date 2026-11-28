import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import "./Login.css";

export default function Login() {
  const [userName,setUserName]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState("");
  const navigate=useNavigate();
  const login=async(e)=>{e.preventDefault();setError("");try{
    const res=await fetch("/djangoapp/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userName,password})});
    const data=await res.json();if(!res.ok)throw new Error(data.error||"Authentication failed.");
    sessionStorage.setItem("username",data.userName);navigate("/dealers");
  }catch(err){setError(err.message);}};
  return <><Header/><main className="modalContainer"><form className="login_panel" onSubmit={login}>
    <label>Username<input className="input_field" value={userName} onChange={e=>setUserName(e.target.value)} required /></label>
    <label>Password<input className="input_field" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
    {error&&<p role="alert">{error}</p>}<button className="action_button" type="submit">Login</button>
    <p><Link to="/register">Register Now</Link></p>
  </form></main></>;
}