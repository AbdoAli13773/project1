import { useState } from "react";
import Home from "./Home"
import About from "./About";
import Contact from "./Contact";
import "./App.css";


function App() {
  return (
    <div>
      <h1>react app</h1>
      <Home />
      <About />
      <Contact />
    </div>
  );
}

export default App;
