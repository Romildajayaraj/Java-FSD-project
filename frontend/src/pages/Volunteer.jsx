import { useState } from "react";
import axios from "axios";
import "../styles/pages.css";

function Volunteer(){

const [name,setName] = useState("");
const [age,setAge] = useState("");
const [message,setMessage] = useState("");

const handleSubmit = async (e)=>{
e.preventDefault();

await axios.post("http://localhost:8080/volunteer", {
  name,
  age,
  message
});

alert("Request sent successfully!");
setName("");
setAge("");
setMessage("");
};

return(

<div className="page-container">

<h1>Talk to a Volunteer 🤝</h1>

<form className="form-box" onSubmit={handleSubmit}>

<input 
type="text" 
placeholder="Your Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input 
type="number" 
placeholder="Your Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<textarea 
placeholder="Describe how you are feeling"
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button type="submit" className="btn">Request Support</button>

</form>

</div>

)

}

export default Volunteer;