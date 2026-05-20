import { useState } from "react";
import "./Contador.css";

function Contador() {
  const [contador, setContador] = useState(0);

  function incrementar() {
    if (contador < 10) {
      setContador(contador + 1);
    }
  }

  function decrementar() {
    if (contador > 0) {
      setContador(contador - 1);
    }
  }

  function resetar() {
    setContador(0);
  }

  function dobrar() {
    if (contador * 2 <= 10) {
      setContador(contador * 2);
    } else {
      setContador(10);
    }
  }

  function corNumero() {
    if (contador > 0) {
      return "green";
    } else if (contador < 0) {
      return "red";
    } else {
      return "gray";
    }
  }

  return (
    <div className="contador-container">
      <h1>Contador</h1>

      <h2 style={{ color: corNumero() }}>{contador}</h2>

      <div className="botoes">
        <button onClick={incrementar}>+</button>

        <button onClick={decrementar}>-</button>

        <button onClick={resetar}>Resetar</button>

        <button onClick={dobrar}>Dobrar</button>
      </div>
    </div>
  );
}

export default Contador;