import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1>AgendaFlow</h1>

        <div className={styles.userArea}>
          <span>Administrador</span>
        </div>
      </header>

      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}

export default Layout;