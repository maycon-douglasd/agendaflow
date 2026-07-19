import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";
import { login } from "../../../services/firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    if (!email || !password) {
      alert("Preencha e-mail e senha.");
      return;
    }

    try {
      await login(email, password);

      alert("Login realizado com sucesso!");

      navigate("/dashboard");
    } catch (error) {
      alert("E-mail ou senha inválidos.");
      console.error(error);
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>AgendaFlow</h1>

        <p className={styles.subtitle}>
          Faça login para acessar o painel administrativo.
        </p>

        <form className={styles.form} onSubmit={handleLogin}>
          <Input
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Senha"
            type="password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button variant="primary">
            Entrar
          </Button>
        </form>
      </div>
    </main>
  );
}

export default Login;