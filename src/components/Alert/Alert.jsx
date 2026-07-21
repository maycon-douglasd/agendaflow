import styles from "./Alert.module.css";

function Alert({ type = "success", message }) {
  if (!message) return null;

  return (
    <div
      className={`${styles.alert} ${
        type === "success" ? styles.success : styles.error
      }`}
    >
      {message}
    </div>
  );
}

export default Alert;