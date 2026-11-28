import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/style.css";
import "../assets/bootstrap.min.css";

export default function Header() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem("username");
  const logout = async () => {
    try { await fetch("/djangoapp/logout"); } finally {
      sessionStorage.clear(); navigate("/login");
    }
  };
  return <nav className="navbar navbar-expand-lg navbar-light" style={{backgroundColor:"darkturquoise",height:"1in"}}>
    <div className="container-fluid"><h2 style={{paddingRight:"5%"}}>Dealerships</h2>
      <div className="navbar-nav me-auto"><Link className="nav-link" to="/dealers">Home</Link><a className="nav-link" href="http://localhost:8000/about">About Us</a><a className="nav-link" href="http://localhost:8000/contact">Contact Us</a></div>
      <div>{username ? <><span className="username">{username}</span><button className="btn btn-link" onClick={logout}>Logout</button></> : <><Link className="nav-link" to="/login">Login</Link><Link className="nav-link" to="/register">Register</Link></>}</div>
    </div>
  </nav>;
}