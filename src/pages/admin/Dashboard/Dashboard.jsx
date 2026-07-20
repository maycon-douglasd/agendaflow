import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

import Layout from "../../../components/Layout/Layout";
import DashboardCard from "../../../components/DashboardCard/DashboardCard";

import { getAppointments } from "../../../services/firebase/firestore";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    agendados: 0,
    confirmados: 0,
    concluidos: 0,
    cancelados: 0,
  });

  useEffect(() => {
    async function loadDashboard() {
      try {
        const appointments = await getAppointments();

        setStats({
          total: appointments.length,
          agendados: appointments.filter(
            (item) => item.status === "Agendado"
          ).length,
          confirmados: appointments.filter(
            (item) => item.status === "Confirmado"
          ).length,
          concluidos: appointments.filter(
            (item) => item.status === "Concluído"
          ).length,
          cancelados: appointments.filter(
            (item) => item.status === "Cancelado"
          ).length,
        });
      } catch (error) {
        console.error(error);
      }
    }

    loadDashboard();
  }, []);

  return (
    <Layout>
      <h2 className={styles.title}>
        Bem-vindo ao painel administrativo
      </h2>

      <div className={styles.grid}>
        <DashboardCard
          title="📅 Total de Agendamentos"
          value={stats.total}
        />

        <DashboardCard
          title="🟡 Agendados"
          value={stats.agendados}
        />

        <DashboardCard
          title="🔵 Confirmados"
          value={stats.confirmados}
        />

        <DashboardCard
          title="🟢 Concluídos"
          value={stats.concluidos}
        />

        <DashboardCard
          title="🔴 Cancelados"
          value={stats.cancelados}
        />
      </div>
    </Layout>
  );
}

export default Dashboard;