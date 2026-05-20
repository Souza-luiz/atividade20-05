import { useState } from "react";
import "./Calculadora.css";

function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");
  const [erro, setErro] = useState("");

  function validarCampos() {
    if (num1 === "" || num2 === "") {
      setErro("Preencha os dois campos!");
      return false;
    }

    setErro("");
    return true;
  }

  function somar() {
    if (!validarCampos()) return;

    setResultado(Number(num1) + Number(num2));
  }

  function subtrair() {
    if (!validarCampos()) return;

    setResultado(Number(num1) - Number(num2));
  }

  function multiplicar() {
    if (!validarCampos()) return;

    setResultado(Number(num1) * Number(num2));
  }

  function dividir() {
    if (!validarCampos()) return;

    if (Number(num2) === 0) {
      setErro("Não é possível dividir por zero!");
      return;
    }

    setErro("");
    setResultado(Number(num1) / Number(num2));
  }

  function potencia() {
    if (!validarCampos()) return;

    setResultado(Number(num1) ** Number(num2));
  }

  function raizQuadrada() {
    if (num1 === "") {
      setErro("Digite o primeiro número!");
      return;
    }

    setErro("");
    setResultado(Math.sqrt(Number(num1)));
  }

  function porcentagem() {
    if (!validarCampos()) return;

    setResultado((Number(num1) * Number(num2)) / 100);
  }

  function limpar() {
    setNum1("");
    setNum2("");
    setResultado("");
    setErro("");
  }

  return (
    <div className="calculadora">
      <h1>Calculadora</h1>

      <input
        type="number"
        placeholder="Primeiro número"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Segundo número"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="botoes">
        <button onClick={somar}>+</button>

        <button onClick={subtrair}>-</button>

        <button onClick={multiplicar}>×</button>

        <button onClick={dividir}>÷</button>

        <button onClick={potencia}>x²</button>

        <button onClick={raizQuadrada}>√</button>

        <button onClick={porcentagem}>%</button>

        <button onClick={limpar} className="limpar">
          Limpar
        </button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      <h2>Resultado: {resultado}</h2>
    </div>
  );
}

export default Calculadora;