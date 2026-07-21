import { Fragment, useEffect, useMemo, useState } from "react";

import Layout from "../../../components/Layout/Layout";
import styles from "./Clients.module.css";

import { getAppointments } from "../../../services/firebase/firestore";

function Clients() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [expandedClient, setExpandedClient] = useState(null);

  useEffect(() => {
    async function loadAppointments() {
      try {
        const data = await getAppointments();
        setAppointments(data);
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
      }
    }

    loadAppointments();
  }, []);

  const clients = useMemo(() => {
    const groupedClients = {};

    appointments.forEach((appointment) => {
      const phone = appointment.phone;

      if (!groupedClients[phone]) {
        groupedClients[phone] = {
          name: appointment.name,
          phone: appointment.phone,
          totalAppointments: 1,
        };
      } else {
        groupedClients[phone].totalAppointments += 1;
      }
    });

    return Object.values(groupedClients)
      .filter((client) => {
        const term = search.toLowerCase();

        return (
          client.name.toLowerCase().includes(term) ||
          client.phone.includes(search)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [appointments, search]);

  function toggleHistory(phone) {
    setExpandedClient((current) => (current === phone ? null : phone));
  }

  function parseDate(date, time) {
    if (!date) return new Date(0);

    const [day, month, year] = date.split("/");
    return new Date(`${year}-${month}-${day}T${time || "00:00"}`);
  }

  function getClientHistory(phone) {
    return appointments
      .filter((appointment) => appointment.phone === phone)
      .sort(
        (a, b) => parseDate(b.date, b.time) - parseDate(a.date, a.time)
      );
  }

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Clientes</h2>

        <input
          type="text"
          placeholder="Buscar por nome ou telefone..."
          className={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {clients.length === 0 ? (
          <p className={styles.empty}>Nenhum cliente encontrado.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Agendamentos</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <Fragment key={client.phone}>
                  <tr>
                    <td>{client.name}</td>
                    <td>{client.phone}</td>
                    <td>{client.totalAppointments}</td>
                    <td>
                      <button
                        className={styles.historyButton}
                        onClick={() => toggleHistory(client.phone)}
                      >
                        {expandedClient === client.phone
                          ? "Ocultar histórico"
                          : "Ver histórico"}
                      </button>
                    </td>
                  </tr>

                  {expandedClient === client.phone && (
                    <tr>
                      <td colSpan={4}>
                        <div className={styles.historyContainer}>
                          {getClientHistory(client.phone).map((appointment, index) => (
                            <div
                              key={appointment.id || index}
                              className={styles.historyCard}
                            >
                              <p>
                                <strong>📅 Data:</strong> {appointment.date}
                              </p>

                              <p>
                                <strong>⏰ Horário:</strong> {appointment.time}
                              </p>

                              <p>
                                <strong>💼 Serviço:</strong> {appointment.service}
                              </p>

                              <p>
                                <strong>📌 Status:</strong> {appointment.status}
                              </p>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default Clients;