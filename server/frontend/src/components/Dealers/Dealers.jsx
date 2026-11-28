import React,{useEffect,useState} from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import "./Dealers.css";
import "../assets/style.css";

export default function Dealers(){
 const [dealers,setDealers]=useState([]);const [states,setStates]=useState([]);const [state,setState]=useState("All");
 useEffect(()=>{(async()=>{try{const r=await fetch("/djangoapp/get_dealers");const d=await r.json();if(!r.ok)throw new Error(d.error);setDealers(d.dealers||[]);setStates([...new Set((d.dealers||[]).map(x=>x.state))]);}catch(e){console.error(e);}})();},[]);
 const filter=async(e)=>{const value=e.target.value;setState(value);const r=await fetch("/djangoapp/get_dealers/"+encodeURIComponent(value));const d=await r.json();if(r.ok)setDealers(d.dealers||[]);};
 const logged=!!sessionStorage.getItem("username");
 return <><Header/><main className="container"><h1>Dealerships</h1><label>Filter by state <select value={state} onChange={filter}><option value="All">All States</option>{states.map(s=><option key={s}>{s}</option>)}</select></label>
 <div className="table-responsive"><table className="table"><thead><tr><th>ID</th><th>Dealer</th><th>City</th><th>Address</th><th>ZIP</th><th>State</th>{logged&&<th>Review</th>}</tr></thead><tbody>{dealers.map(d=><tr key={d.id}><td>{d.id}</td><td><Link to={"/dealer/"+d.id}>{d.full_name}</Link></td><td>{d.city}</td><td>{d.address}</td><td>{d.zip}</td><td>{d.state}</td>{logged&&<td><Link to={"/postreview/"+d.id}>Post review</Link></td>}</tr>)}</tbody></table></div></main></>;
}