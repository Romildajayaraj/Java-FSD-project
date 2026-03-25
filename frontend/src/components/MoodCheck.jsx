import { useState } from "react";
import "../styles/mood.css";

function MoodCheck(){

const [message,setMessage] = useState("")

function handleMood(mood){

if(mood === "happy"){
setMessage("😊 That's great! Keep spreading positivity and doing things you love.");
}

else if(mood === "okay"){
setMessage("😐 It's okay to feel neutral. Maybe try a small activity you enjoy today.");
}

else if(mood === "sad"){
setMessage("😔 I'm sorry you're feeling sad. Talking to someone you trust might help.");
}

else if(mood === "angry"){
setMessage("😡 Take a deep breath. Try stepping away and relaxing for a few minutes.");
}

else if(mood === "anxious"){
setMessage("😰 Try slow breathing or a short walk. Everything will be okay.");
}

}

return(

<div className="mood-container">

<h2>How Are You Feeling Today?</h2>

<div className="mood-buttons">

<button onClick={()=>handleMood("happy")}>😊 Happy</button>

<button onClick={()=>handleMood("okay")}>😐 Okay</button>

<button onClick={()=>handleMood("sad")}>😔 Sad</button>

<button onClick={()=>handleMood("angry")}>😡 Angry</button>

<button onClick={()=>handleMood("anxious")}>😰 Anxious</button>

</div>

{message && <p className="mood-message">{message}</p>}

</div>

)

}

export default MoodCheck