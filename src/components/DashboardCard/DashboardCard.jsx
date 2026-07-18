import styles from "./DashboardCard.module.css";

function DashboardCard({ title, description }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default DashboardCard;