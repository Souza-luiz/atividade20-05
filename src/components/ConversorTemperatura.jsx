import { useState } from "react";
import "./ConversorTemperatura.css";

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState("");

  const c = Number(celsius);

  const fahrenheit = (c * 9) / 5 + 32;
  const kelvin = c + 273.15;

  function dicaTemperatura() {
    if (celsius === "") return "";

    if (c < 0) return "Muito frio ❄️";
    if (c >= 0 && c <= 25) return "Confortável 🙂";
    return "Muito quente 🔥";
  }

  function handleChange(e) {
    const valor = e.target.value;

    // validação do zero absoluto
    if (Number(valor) < -273.15) return;

    setCelsius(valor);
  }

  return (
    <div className="container">
      <h1>Conversor de Temperatura</h1>

      <input
        type="number"
        placeholder="Digite Celsius"
        value={celsius}
        onChange={handleChange}
      />

      {celsius !== "" && (
        <div className="resultados">
          <p>Fahrenheit: {fahrenheit.toFixed(2)} °F</p>
          <p>Kelvin: {kelvin.toFixed(2)} K</p>
        </div>
      )}

      <h3>{dicaTemperatura()}</h3>
    </div>
  );
}

export default ConversorTemperatura;