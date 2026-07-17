import styles from "./Home.module.css";
import Button from "../components/Button/Button";

function Home() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <h1 className={styles.title}>AgendaFlow</h1>
                </div>

                <Button variant="secondary">
                    Entrar
                </Button>
            </header>

            <main>
                <section className={styles.hero}>
                    <h2>Organize seus agendamentos com facilidade</h2>

                    <p>
                        Gerencie agendas, horários e atendimentos em um único lugar.
                    </p>

                    <Button variant="primary">
                        Novo Agendamento
                    </Button>
                </section>

                <section className={styles.agendas}>
                    <h2>Agendas Disponíveis</h2>

                    <p>Nenhuma agenda disponível no momento.</p>
                </section>
            </main>
        </>
    );
}

export default Home;