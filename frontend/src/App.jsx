import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Motivation from "./pages/Motivation";
import Chat from "./pages/Chat";
import Volunteer from "./pages/Volunteer";
import SelfCare from "./pages/SelfCare";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/motivation" element={<Motivation />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/selfcare" element={<SelfCare />} />
        <Route path="/contact" element={<Contact />} />
       
      </Routes>

     <Footer/>

    </Router>
  );
}

export default App;