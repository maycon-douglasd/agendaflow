import styles from "./Dashboard.module.css";

import Layout from "../../../components/Layout/Layout";
import DashboardCard from "../../../components/DashboardCard/DashboardCard";

function Dashboard() {
  return (
    <Layout>
      <h2 className={styles.title}>Bem-vindo ao painel administrativo</h2>

      <div className={styles.grid}>
        <DashboardCard
          title="📅 Agendamentos"
          description="Visualize e gerencie todos os agendamentos."
        />

        <DashboardCard
          title="👥 Clientes"
          description="Consulte os clientes cadastrados."
        />

        <DashboardCard
          title="⚙ Configurações"
          description="Configure o sistema."
        />
      </div>
    </Layout>
  );
}

export default Dashboard;