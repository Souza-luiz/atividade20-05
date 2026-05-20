import { useState } from "react";
import "./PerfilCard.css";

function PerfilCard({ nome, profissao, foto, bio }) {
  const [seguindo, setSeguindo] = useState(false);

  function handleSeguir() {
    setSeguindo(!seguindo);
  }

  return (
    <div className="perfil-card">
      <img src={foto} alt={nome} className="perfil-foto" />

      <h2>{nome}</h2>

      <h4>{profissao}</h4>

      <p>{bio}</p>

      <button
        className={seguindo ? "btn-seguindo" : "btn-seguir"}
        onClick={handleSeguir}
      >
        {seguindo ? "Seguindo" : "Seguir"}
      </button>
    </div>
  );
}

export default PerfilCard;