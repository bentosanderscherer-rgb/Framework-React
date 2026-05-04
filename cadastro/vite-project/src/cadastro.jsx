import { useState } from "react";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const cadastrar = () => {
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    const usuario = {
      nome: nome,
      email: email,
      senha: senha,
    };

    const usuarioString = JSON.stringify(usuario);

    console.log(usuarioString);
  };

  return (
    <div>
      <h2>Criar conta</h2>

      <input
        type="text"
        placeholder="Seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="email"
        placeholder="Seu E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <button onClick={cadastrar}>Cadastrar</button>

      <p>
        <a href="/login">Já tenho conta</a>
      </p>
    </div>
  );
}

export default Cadastro;