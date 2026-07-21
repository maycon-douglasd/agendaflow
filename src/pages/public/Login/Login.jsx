import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";
import Alert from "../../../components/Alert/Alert";
import { login } from "../../../services/firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  function clearMessage() {
    if (message) {
      setMessage("");
      setMessageType("");
    }
  }

  async function handleLogin(event) {
    event.preventDefault();

    if (!email || !password) {
      setMessage("Preencha e-mail e senha.");
      setMessageType("error");
      return;
    }

    try {
      await login(email, password);

      setMessage("Login realizado com sucesso!");
      setMessageType("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);
    } catch (error) {
      setMessage("E-mail ou senha inválidos.");
      setMessageType("error");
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

        {message && (
          <Alert
            type={messageType}
            message={message}
          />
        )}

        <form className={styles.form} onSubmit={handleLogin}>
          <Input
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => {
              clearMessage();
              setEmail(e.target.value);
            }}
          />

          <Input
            label="Senha"
            type="password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => {
              clearMessage();
              setPassword(e.target.value);
            }}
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