import styles from "./Input.module.css";

function Input({ label, type = "text", placeholder, ...props }) {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>

      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
}

export default Input;