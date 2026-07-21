import { useEffect, useState } from "react";

import styles from "./Schedule.module.css";

import Input from "../../../components/Input/Input";
import Select from "../../../components/Select/Select";
import Button from "../../../components/Button/Button";
import Alert from "../../../components/Alert/Alert";

import {
  createAppointment,
  getAppointmentsByDate,
} from "../../../services/firebase/firestore";

const availableTimes = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

function Schedule() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [busyTimes, setBusyTimes] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    async function loadBusyTimes() {
      if (!date) {
        setBusyTimes([]);
        return;
      }

      try {
        const appointments = await getAppointmentsByDate(date);

        setBusyTimes(appointments.map((appointment) => appointment.time));
      } catch (error) {
        console.error(error);

        setMessageType("error");
        setMessage("Erro ao carregar os horários.");
      }
    }

    loadBusyTimes();
  }, [date]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  function clearMessage() {
    if (message) {
      setMessage("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name || !phone || !service || !date || !time) {
      setMessageType("error");
      setMessage("Preencha todos os campos.");
      return;
    }

    if (busyTimes.includes(time)) {
      setMessageType("error");
      setMessage("Este horário já está ocupado.");
      return;
    }

    setIsSubmitting(true);

    try {
      await createAppointment({
        name,
        phone,
        service,
        date,
        time,
      });

      setMessageType("success");
      setMessage("Agendamento realizado com sucesso!");

      setName("");
      setPhone("");
      setService("");
      setDate("");
      setTime("");
      setBusyTimes([]);
    } catch (error) {
      console.error(error);

      setMessageType("error");
      setMessage(error.message || "Erro ao realizar o agendamento.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Novo Agendamento</h1>

        <p className={styles.subtitle}>
          Preencha os dados abaixo para agendar seu atendimento.
        </p>

        <Alert type={messageType} message={message} />

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Nome"
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearMessage();
            }}
          />

          <Input
            label="Telefone"
            type="tel"
            placeholder="(84) 99999-9999"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearMessage();
            }}
          />

          <Select
            label="Serviço"
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              clearMessage();
            }}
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
            onChange={(e) => {
              setDate(e.target.value);
              setTime("");
              clearMessage();
            }}

          />

          <Select
            label="Horário"
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              clearMessage();
            }}
          >
            <option value="">Selecione um horário</option>

            {availableTimes
              .filter((hour) => !busyTimes.includes(hour))
              .map((hour) => (
                <option key={hour} value={hour}>
                  {hour}
                </option>
              ))}
          </Select>

          <Button
            variant="primary"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Agendando..." : "Agendar"}
          </Button>
        </form>
      </div>
    </main>
  );
}

export default Schedule;