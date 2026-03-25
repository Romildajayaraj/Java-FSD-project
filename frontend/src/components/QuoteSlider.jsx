import { useState, useEffect } from "react";
import "../styles/quotes.css";

function QuoteSlider(){

const quotes = [

"Your mental health is a priority.",
"You are stronger than your anxiety.",
"Healing takes time, and asking for help is brave.",
"You deserve peace and happiness.",
"Small steps every day lead to big changes."

]

const [index,setIndex] = useState(0)

useEffect(()=>{

const interval = setInterval(()=>{

setIndex((prev)=>(prev+1)%quotes.length)

},3000)

return ()=> clearInterval(interval)

},[])

return(

<div className="quote-slider">

<h2>Daily Motivation</h2>

<div className="quote-box">

<p>"{quotes[index]}"</p>

</div>

</div>

)

}

export default QuoteSlider