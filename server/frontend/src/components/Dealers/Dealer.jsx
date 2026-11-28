import React,{useEffect,useState} from "react";
import {useParams,Link} from "react-router-dom";
import Header from "../Header/Header";
import "./Dealers.css";
export default function Dealer(){
 const {id}=useParams();const [dealer,setDealer]=useState(null);const [reviews,setReviews]=useState([]);
 useEffect(()=>{(async()=>{const [a,b]=await Promise.all([fetch("/djangoapp/dealer/"+id),fetch("/djangoapp/reviews/dealer/"+id)]);const x=await a.json(),y=await b.json();if(a.ok)setDealer((x.dealer||[])[0]||x.dealer);if(b.ok)setReviews(y.reviews||[]);})();},[id]);
 return <><Header/><main className="container"><h1>{dealer?.full_name||"Dealer details"}</h1>{dealer&&<p>{dealer.city}, {dealer.address}, {dealer.zip}, {dealer.state}</p>}
 {sessionStorage.getItem("username")&&<Link to={"/postreview/"+id}>Post a review</Link>}<h2>Customer reviews</h2>{reviews.length?reviews.map(r=><article className="review_panel" key={r.id}><p>{r.review}</p><small>{r.name} · {r.car_make} {r.car_model} {r.car_year} · {r.sentiment||"Not analyzed"}</small></article>):<p>No reviews yet.</p>}</main></>;
}