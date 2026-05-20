import { useState } from "react";
import "./FormularioNome.css";

function FormularioNome() {
  const [nome, setNome] = useState("");

  function limparNome() {
    setNome("");
  }

  return (
    <div className="formulario-container">
      <h1>Formulário de Nome</h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <button onClick={limparNome}>Limpar</button>

      <p>Seu nome tem {nome.length} letras</p>

      {nome.length >= 3 ? (
        <h2>Olá, {nome}!</h2>
      ) : nome.length > 0 ? (
        <p className="erro">
          O nome deve ter pelo menos 3 caracteres
        </p>
      ) : null}
    </div>
  );
}

export default FormularioNome;