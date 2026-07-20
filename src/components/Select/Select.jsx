import styles from "./Select.module.css";

function Select({
  label,
  value,
  onChange,
  children,
  ...props
}) {
  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>

      <select
        className={styles.select}
        value={value}
        onChange={onChange}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export default Select;