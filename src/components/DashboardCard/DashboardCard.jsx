import styles from "./DashboardCard.module.css";

function DashboardCard({
  title,
  description,
  value,
  onClick,
}) {
  return (
    <div
      className={styles.card}
      onClick={onClick}
    >
      <h3>{title}</h3>

      {value !== undefined && (
        <span className={styles.value}>
          {value}
        </span>
      )}

      {description && (
        <p>{description}</p>
      )}
    </div>
  );
}

export default DashboardCard;