import { useState } from "react";
import "./ListaTarefas.css";

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState("");

  function adicionarTarefa() {
    if (novaTarefa.trim() === "") {
      return;
    }

    const nova = {
      id: Date.now(),
      texto: novaTarefa,
      concluida: false,
    };

    setTarefas([...tarefas, nova]);
    setNovaTarefa("");
  }

  function removerTarefa(id) {
    const listaAtualizada = tarefas.filter(
      (tarefa) => tarefa.id !== id
    );

    setTarefas(listaAtualizada);
  }

  function toggleConcluida(id) {
    const tarefasAtualizadas = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida,
        };
      }

      return tarefa;
    });

    setTarefas(tarefasAtualizadas);
  }

  return (
    <div className="lista-container">
      <h1>Lista de Tarefas</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite uma tarefa"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />

        <button onClick={adicionarTarefa}>
          Adicionar
        </button>
      </div>

      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa ainda</p>
      ) : (
        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              <div className="tarefa-info">
                <input
                  type="checkbox"
                  checked={tarefa.concluida}
                  onChange={() =>
                    toggleConcluida(tarefa.id)
                  }
                />

                <span
                  className={
                    tarefa.concluida ? "concluida" : ""
                  }
                >
                  {tarefa.texto}
                </span>
              </div>

              <button
                className="btn-remover"
                onClick={() =>
                  removerTarefa(tarefa.id)
                }
              >
                X
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaTarefas;