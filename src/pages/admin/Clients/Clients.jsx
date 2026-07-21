import { useEffect, useMemo, useState } from "react";

import Layout from "../../../components/Layout/Layout";
import styles from "./Clients.module.css";

import { getAppointments } from "../../../services/firebase/firestore";

function Clients() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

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
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.phone}>
                  <td>{client.name}</td>
                  <td>{client.phone}</td>
                  <td>{client.totalAppointments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default Clients;