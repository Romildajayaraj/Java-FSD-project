import { useState } from "react";
import axios from "axios";
import "../styles/pages.css";

function Contact(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [message,setMessage] = useState("");

const handleSubmit = async (e)=>{
e.preventDefault();

try{

await axios.post("http://localhost:8080/contact", {
  name,
  email,
  message
});

alert("Message sent successfully!");

setName("");
setEmail("");
setMessage("");

}catch(error){
console.error(error);
alert("Error sending message!");
}

};

return(

<div className="page-container">

<h1>Contact Us 📩</h1>

<form className="form-box" onSubmit={handleSubmit}>

<input 
type="text" 
placeholder="Your Name" 
value={name}
onChange={(e)=>setName(e.target.value)}
required 
/>

<input 
type="email" 
placeholder="Your Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required 
/>

<textarea 
placeholder="Your Message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button type="submit" className="btn">Send Message</button>

</form>

</div>

)

}

export default Contact;