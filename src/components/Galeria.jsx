import { useEffect, useState } from "react";
import "./Galeria.css";

function Galeria() {
  const imagens = [
    "https://picsum.photos/500/500?random=1",
    "https://picsum.photos/500/500?random=2",
    "https://picsum.photos/500/500?random=3",
    "https://picsum.photos/500/500?random=4",
    "https://picsum.photos/500/500?random=5",
    "https://picsum.photos/500/500?random=6",
  ];

  const [indice, setIndice] = useState(0);

  function anterior() {
    setIndice((prev) => (prev === 0 ? imagens.length - 1 : prev - 1));
  }

  function proximo() {
    setIndice((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
  }

  function selecionarImagem(i) {
    setIndice(i);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndice((prev) => (prev + 1) % imagens.length);
    }, 3000);

    return () => clearTimeout(timer);
  }, [indice]);

  return (
    <div className="galeria">
      <h1>Galeria</h1>

      <div className="principal">
        <img src={imagens[indice]} alt="Selecionada" />

        <p>
          Imagem {indice + 1} de {imagens.length}
        </p>

        <div className="botoes">
          <button onClick={anterior}>Anterior</button>

          <button onClick={proximo}>Próximo</button>
        </div>
      </div>

      <div className="miniaturas">
        {imagens.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`mini-${i}`}
            onClick={() => selecionarImagem(i)}
            className={i === indice ? "ativa" : ""}
          />
        ))}
      </div>
    </div>
  );
}

export default Galeria;