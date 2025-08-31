import { useState } from "react";

function About() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandom = () => {
    const num = Math.floor(Math.random() * 100); 
    setRandomNumber(num);
  };

  return (
    <div>
      <h2>About Component</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      {randomNumber !== null && <p>Random Number: {randomNumber}</p>}
    </div>
  );
}

export default About;
