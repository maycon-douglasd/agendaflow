import { useCallback, useEffect, useMemo, useState } from "react";

import Layout from "../../../components/Layout/Layout";
import styles from "./Appointments.module.css";

import {
  getAppointments,
  updateAppointmentStatus,
} from "../../../services/firebase/firestore";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [filterDate, setFilterDate] = useState("");
  const [searchName, setSearchName] = useState("");

  const loadAppointments = useCallback(async () => {
    try {
      const data = await getAppointments();
      setAppointments(data);
    } catch (error) {
      console.error("Erro ao carregar agendamentos:", error);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  async function handleStatusChange(id, status) {
    try {
      await updateAppointmentStatus(id, status);
      await loadAppointments();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  }

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesDate =
        !filterDate || appointment.date === filterDate;

      const matchesName =
        !searchName.trim() ||
        appointment.name
          ?.toLowerCase()
          .includes(searchName.trim().toLowerCase());

      return matchesDate && matchesName;
    });
  }, [appointments, filterDate, searchName]);

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Agendamentos</h2>

        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label>Buscar cliente</label>

            <input
              type="text"
              placeholder="Digite o nome..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <label>Filtrar por data</label>

            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>

          <button
            className={styles.clearButton}
            onClick={() => {
              setSearchName("");
              setFilterDate("");
            }}
          >
            Limpar
          </button>
        </div>

        {filteredAppointments.length === 0 ? (
          <p className={styles.empty}>
            Nenhum agendamento encontrado.
          </p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Telefone</th>
                  <th>Serviço</th>
                  <th>Data</th>
                  <th>Horário</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.name}</td>
                    <td>{appointment.phone}</td>
                    <td>{appointment.service}</td>
                    <td>{appointment.date}</td>
                    <td>{appointment.time}</td>
                    <td>
                      <select
                        value={appointment.status}
                        onChange={(e) =>
                          handleStatusChange(
                            appointment.id,
                            e.target.value
                          )
                        }
                      >
                        <option>Agendado</option>
                        <option>Confirmado</option>
                        <option>Concluído</option>
                        <option>Cancelado</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Appointments;