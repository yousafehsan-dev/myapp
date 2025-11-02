
import React from 'react'
import { useState } from "react";


export default function Textfom(props) {
  const handleUpClick = ()=>{
// console.log("upper case click" + text)
let newText = text.toUpperCase();
setText(newText);
  }
  const handleloClick = ()=>{
// console.log("upper case click" + text)
let newText = text.toLowerCase();
setText(newText);
  }
    const handleOnchange = (event)=>{
   // console.log("handle on change")
   setText(event.target.value) 
    }
  const [text, setText] = useState('Enter your Text');
  return (
    <>
    <div className='container'>
        <h1>{props.heading} </h1>
        <div className="mb-3">
        <textarea className="form-control" id="exampleFormControlTextarea1" rows="8" value={text} onChange={handleOnchange}></textarea>
       <button className="btn btn-primary my-3 mx-2" onClick={handleUpClick} >Convert to Uppercase</button>
       <button className="btn btn-primary my-3 mx-2" onClick={handleloClick} >Convert to Uppercase</button>
        </div>
          </div>
          <div className="container">
            <h2>Your text summary</h2>
            <p> {text.split(" ").length}words and {text.length} charaters</p>
            <p> {0.008 * text.split("").length} minutes read </p>
            <h2>Preview</h2>
            <p>{text}</p>
          </div>
          </>

  )
}
