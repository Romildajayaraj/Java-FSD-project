import { useState } from "react";
import { Link } from "react-router-dom";
import QuoteSlider from "../components/QuoteSlider"
import MoodCheck from "../components/MoodCheck"
import Footer from "../components/Footer"
import Calm1 from "../audio/calm1.mp3";
import Calm2 from "../audio/calm2.mp3";
import Calm3 from "../audio/calm3.mp3";
import Calm4 from "../audio/calm4.mp3";
import "../styles/home.css"

function Home(){
const [popup,setPopup] = useState(null);
const [showAnswer1, setShowAnswer1] = useState(false);
const [showAnswer2, setShowAnswer2] = useState(false);

return(

<div className="home">

<section className="hero">

<h1>Your Mind Matters ❤️</h1>

<p>
A safe place where you can relax, talk anonymously,
play small games and feel supported.
</p>

<div className="hero-buttons">
<Link to="/chat">
<button>Start Anonymous Chat</button>
</Link>
</div>

</section>


<section className="quotes">

<QuoteSlider/>

</section>


<section className="mood">

<MoodCheck/>

</section>


<section className="tools">

<h2>Quick Relax Tools</h2>

<div className="tool-cards">

<div className="card" onClick={()=>setPopup("breathing")}>
🧘 Breathing Exercise
</div>

<div className="card" onClick={()=>setPopup("music")}>
🎵 Calm Music
</div>

<div className="card" onClick={()=>setPopup("games")}>
🧠 Mind Games
</div>

<div className="card" onClick={()=>setPopup("chat")}>
💬 Anonymous Chat
</div>

<div className="card" onClick={()=>setPopup("tips")}>
🌿 Stress Tips
</div>

</div>


</section>

{popup && (

<div className="popup-overlay">

<div className="popup-box">

<button className="close-btn" onClick={()=>setPopup(null)}>X</button>

{popup === "breathing" && (
<div>
<h2>Breathing Exercise</h2>
<ol>
<li>Inhale slowly for 4 seconds</li>
<li>Hold breath for 4 seconds</li>
<li>Exhale slowly for 4 seconds</li>
<li>Repeat 10 times</li>
</ol>
</div>
)}

{popup === "music" && (
<div>
<h2>Calm Music</h2>

<h4>Track 1</h4>
<audio controls>
<source src={Calm1} type="audio/mpeg"/>
</audio>

<h4>Track 2</h4>
<audio controls>
<source src={Calm2} type="audio/mpeg"/>
</audio>

<h4>Track 3</h4>
<audio controls>
<source src={Calm3} type="audio/mpeg"/>
</audio>

<h4>Track 4</h4>
<audio controls>
<source src={Calm4} type="audio/mpeg"/>
</audio>

</div>
)}

{popup === "games" && (
<div>

<h2>Mind Game</h2>

<p>What comes next?</p>
<p>2, 4, 8, 16, ?</p>

<button onClick={() => setShowAnswer1(true)}>
Show Answer
</button>

{showAnswer1 && <p>Answer: 32</p>}

<br /><br />

<p>A + B = 76</p>
<p>A - B = 38</p>
<p>A / B = ?</p>

<button onClick={() => setShowAnswer2(true)}>
Show Answer
</button>

{showAnswer2 && <p>Answer: 3</p>}

</div>
)}

{popup === "chat" && (
<div>
<h2>Anonymous Chat</h2>
<p>You can talk freely without revealing your identity.</p>

<Link to="/chat">
<button>Start Chat</button>
</Link>

</div>
)}

{popup === "tips" && (
<div>
<h2>Stress Tips</h2>
<ul>
<li>Take a short walk</li>
<li>Drink water</li>
<li>Write your thoughts</li>
<li>Practice breathing</li>
</ul>
</div>
)}

</div>

</div>

)}
</div>

);

}

export default Home