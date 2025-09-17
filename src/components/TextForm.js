import React, { useState } from "react";

export default function TextForm(props) {
    const handleUpClick = ()=>
    {
        let newText = text.toUpperCase();
        setText(newText)
    }
    const handleOnChange = (event)=>
    {
        setText(event.target.value)
    }
    const handleLowClick = ()=>
    {
        let newText = text.toLowerCase();
        setText(newText)
    }
    const handleClearClick = ()=>
    {
        let newText = "";
        setText(newText)
    }
    const handleCopy = ()=>
    {
        var text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
    }
  const [text, setText] = useState("");
  return (
    <>
    <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
      <h2>{props.heading}</h2>
      <div className="mb-3">
        <textarea className="form-control" value ={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#525252':'white', color: props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
      </div>
      <button className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to UpperCase</button>
      <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>Convert to LowerCase</button>
      <button className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>Clear Text</button>
      <button className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy Text</button>
    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>Your text summary</h2>
        <p>{text.split(/\s+/).filter(word =>word.trim()!=="").length} words and {text.length} characters</p>
        <p>{0.008*text.split(/\s+/).filter(word =>word.trim()!=="").length} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something to preview here"}</p>
    </div>
    </>
  );
}
