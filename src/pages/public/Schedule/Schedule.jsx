import { useState } from "react";

import styles from "./Schedule.module.css";

import Input from "../../../components/Input/Input";
import Select from "../../../components/Select/Select";
import Button from "../../../components/Button/Button";

import { createAppointment } from "../../../services/firebase/firestore";

function Schedule() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name || !phone || !service || !date || !time) {
      alert("Preencha todos os campos.");
      return;
    }

    try {
      await createAppointment({
        name,
        phone,
        service,
        date,
        time,
      });

      alert("Agendamento realizado com sucesso!");

      setName("");
      setPhone("");
      setService("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error(error);
      alert("Erro ao realizar o agendamento.");
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Novo Agendamento</h1>

        <p className={styles.subtitle}>
          Preencha os dados abaixo para agendar seu atendimento.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Nome"
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Telefone"
            type="tel"
            placeholder="(84) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <Select
            label="Serviço"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">Selecione um serviço</option>
            <option value="consulta">Consulta</option>
            <option value="retorno">Retorno</option>
            <option value="avaliacao">Avaliação</option>
          </Select>

          <Input
            label="Data"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <Select
            label="Horário"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="">Selecione um horário</option>
            <option value="08:00">08:00</option>
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
            <option value="13:00">13:00</option>
            <option value="14:00">14:00</option>
            <option value="15:00">15:00</option>
            <option value="16:00">16:00</option>
          </Select>

          <Button variant="primary" type="submit">
            Agendar
          </Button>
        </form>
      </div>
    </main>
  );
}

export default Schedule;