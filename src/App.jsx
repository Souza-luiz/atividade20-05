import PerfilCard from "./components/PerfilCard";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <PerfilCard
        nome="Ana Silva"
        profissao="Desenvolvedora Front-end"
        foto="https://i.pravatar.cc/150?img=5"
        bio="Apaixonada por React e interfaces modernas."
      />

      <PerfilCard
        nome="Carlos Souza"
        profissao="Designer UX/UI"
        foto="https://i.pravatar.cc/150?img=12"
        bio="Especialista em experiência do usuário."
      />

      <PerfilCard
        nome="Marina Costa"
        profissao="Engenheira de Software"
        foto="https://i.pravatar.cc/150?img=32"
        bio="Desenvolve sistemas escaláveis e eficientes."
      />
    </div>
  );
}

export default App;