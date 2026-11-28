import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({ userName: "", firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError("");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    try {
      const response = await fetch("/djangoapp/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Registration failed.");
      setDone(true);
    } catch (err) { setError(err.message); }
  };
  return <><Header /><main className="register_container"><h1 className="header">Sign Up</h1>
    {done ? <p>Account created. <Link to="/login">Log in</Link></p> : <form className="inputs" onSubmit={submit}>
      {["userName","firstName","lastName","email","password","confirmPassword"].map((name) => <label className="register_field" key={name}>{({userName:"Username",firstName:"First name",lastName:"Last name",email:"Email",password:"Password",confirmPassword:"Confirm password"})[name]}
        <input className="input_field" name={name} type={name.toLowerCase().includes("password") ? "password" : name==="email" ? "email" : "text"} required value={form[name]} onChange={change} />
      </label>)}
      {error && <p role="alert">{error}</p>}<button className="submit" type="submit">Create account</button>
    </form>}<p><Link to="/login">Already registered? Login</Link></p></main></>;
}