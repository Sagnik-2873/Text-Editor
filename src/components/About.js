import React from "react";

export default function About(props) {
    // const [myStyle, setMyStyle] = useState({
    //     color: 'black', backgroundColor:'white'
    // })
    // const [btntext, setbtntext] = useState("Enable Dark Mode")
    // const toggleStyle = ()=>{
    //     if(myStyle.color === 'black'){
    //         setMyStyle({
    //             color: 'white', backgroundColor:'black', border:'1px solid white'
    //         })
    //         setbtntext("Enable Light Mode")
    //     }
    //     else
    //     {
    //         setMyStyle({
    //             color: 'black', backgroundColor:'white'
    //         })
    //         setbtntext("Enable Dark Mode")
    //     }
    // }

    let myStyle = {
      color: props.mode ==='dark'?'white':'rgb(43 56 65)',
      backgroundColor: props.mode ==='dark'?'rgb(43 56 65)':'white'
    }
  return (
    <div className="container" style={myStyle}>
      <h1> About Us </h1>
      <div className="accordion" id="accordionPanelsStayOpenExample" style={myStyle}>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseOne"
              aria-expanded="true"
              aria-controls="panelsStayOpen-collapseOne"
            >
              Bombardiro Crocodillo
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseOne"
            className="accordion-collapse collapse show"
          >
            <div className="accordion-body" style={myStyle}>
              <strong>Bombardino Crocodilo, a flying alligator,
              who flies and bombs his enemies. He don't believe in Allah,
              and he loves bombs. He feeds on the spirit of your mother.</strong>
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseTwo"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseTwo"
            >
              Brr Brr Patapim
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseTwo"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              <strong>It is believed Brr Brr Patapim was the first kneaded human, 
                formed from the leftover flour, seeds, and stories of the Founding 
                Feast—the mythical meal said to have birthed many ancient hybrid lineages. 
                While others became vocal, vibrant, and visible... 
                he rooted himself in purpose and vanished into the forest.</strong>
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseThree"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseThree"
            >
              Tung Tung Tung Sahur
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseThree"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              <strong>Tung Tung Tung Sahur is a terrifying anomaly in the form of a night patrol drum.
                 Legend has it that if you are called for Sahur three times and don't respond, it will appear and haunt you.
                  Its sound resembles that of a beating drum, "tung tung tung."
                 It was first discovered at Pentungan Sahur Pos Ronda Malam.</strong>
            </div>
          </div>
        </div>
      </div>
      {/* <div className ="container"> 
        <button onClick={toggleStyle} type="button" className="btn btn-primary"> {btntext} </button>
      </div> */}
    </div>
  );
}
