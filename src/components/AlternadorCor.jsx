import { useState } from "react";
import "./AlternadorCor.css";

function AlternadorCor() {
  const cores = ["blue", "red", "green"];

  const [indiceCor, setIndiceCor] = useState(0);

  function trocarCor() {
    setIndiceCor((indiceCor + 1) % cores.length);
  }

  return (
    <div className="container">
      <div
        className="quadrado"
        onClick={trocarCor}
        style={{
          backgroundColor: cores[indiceCor],
        }}
      ></div>

      <h2>Cor atual: {cores[indiceCor]}</h2>
    </div>
  );
}

export default AlternadorCor;