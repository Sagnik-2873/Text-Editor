import "./App.css";

import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import React, { useState } from 'react';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";
function App() {
  const [mode, setmode] = useState('light');
  const [alert, setalert] = useState(null);

  const showAlert = (message, type)=>{
    setalert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setalert(null);
    }, 1200);
  }
  const toggleMode = ()=>
  {
    if(mode ==='light'){
      setmode('dark')
      document.body.style.backgroundColor = 'rgb(43 56 65)';
      showAlert("Dark mode enabled", "success");
    }
    else{
      setmode('light')
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode enabled", "success");
    }
  }
  return (
    <>
    <Router>
    <Navbar title = "TextUtils" aboutText="About Us" mode={mode} toggleMode={toggleMode} />
    <Alert alert={alert}/>
    <div className="container my-3">
    <Routes>
          <Route path="/about" element={<About mode={mode}/>}>
          </Route>
          <Route path="/" element={<TextForm heading="Enter the text to analyze" mode={mode}/>}>
          </Route>
        </Routes>
    </div>
    </Router>
    </>
  );
}

export default App;
