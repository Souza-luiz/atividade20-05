import { useEffect, useState } from "react";
import "./Quiz.css";

function Quiz() {
  const perguntas = [
    {
      pergunta: "Qual a capital do Brasil?",
      opcoes: ["São Paulo", "Brasília", "Rio de Janeiro"],
      correta: 1,
    },
    {
      pergunta: "Quanto é 2 + 2?",
      opcoes: ["3", "4", "5"],
      correta: 1,
    },
    {
      pergunta: "Qual linguagem é usada no React?",
      opcoes: ["Java", "Python", "JavaScript"],
      correta: 2,
    },
  ];

  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [pontos, setPontos] = useState(0);
  const [quizFinalizado, setQuizFinalizado] = useState(false);
  const [tempo, setTempo] = useState(10);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (quizFinalizado) return;

    if (tempo === 0) {
      proximaPergunta();
      return;
    }

    const timer = setTimeout(() => {
      setTempo(tempo - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [tempo, quizFinalizado]);

  function responder(indice) {
    const correta = perguntas[perguntaAtual].correta;

    if (indice === correta) {
      setPontos((prev) => prev + 1);
      setFeedback("correto");
    } else {
      setFeedback("errado");
    }

    setTimeout(() => {
      proximaPergunta();
    }, 800);
  }

  function proximaPergunta() {
    setFeedback(null);
    setTempo(10);

    if (perguntaAtual + 1 < perguntas.length) {
      setPerguntaAtual(perguntaAtual + 1);
    } else {
      setQuizFinalizado(true);
    }
  }

  function reiniciar() {
    setPerguntaAtual(0);
    setPontos(0);
    setQuizFinalizado(false);
    setTempo(10);
    setFeedback(null);
  }

  if (quizFinalizado) {
    return (
      <div className="quiz">
        <h1>Quiz finalizado!</h1>
        <h2>
          Você acertou {pontos} de {perguntas.length} perguntas!
        </h2>

        <button onClick={reiniciar}>Recomeçar</button>
      </div>
    );
  }

  return (
    <div className="quiz">
      <h1>Quiz</h1>

      <h3>Tempo: {tempo}s</h3>

      <h2>{perguntas[perguntaAtual].pergunta}</h2>

      <div className="opcoes">
        {perguntas[perguntaAtual].opcoes.map((opcao, i) => (
          <button
            key={i}
            onClick={() => responder(i)}
            className={
              feedback === "correto" && i === perguntas[perguntaAtual].correta
                ? "correto"
                : feedback === "errado"
                ? "errado"
                : ""
            }
          >
            {opcao}
          </button>
        ))}
      </div>

      <h3>
        Pontos: {pontos} / {perguntas.length}
      </h3>
    </div>
  );
}

export default Quiz;