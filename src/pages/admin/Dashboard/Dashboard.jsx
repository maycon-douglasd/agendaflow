import Layout from "../../../components/Layout/Layout";
import DashboardCard from "../../../components/DashboardCard/DashboardCard";

function Dashboard() {
  return (
    <Layout>
      <h2>Bem-vindo ao painel administrativo</h2>

      <DashboardCard
        title="Agendamentos"
        description="Visualize e gerencie todos os agendamentos."
      />

      <DashboardCard
        title="Clientes"
        description="Consulte os clientes cadastrados."
      />

      <DashboardCard
        title="Configurações"
        description="Configure o sistema."
      />
    </Layout>
  );
}

export default Dashboard;