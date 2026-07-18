import styles from "./Home.module.css";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <h1 className={styles.title}>AgendaFlow</h1>
                </div>

                <Link to="/login" className={styles.link}>
                    <Button variant="secondary">
                        Entrar
                    </Button>
                </Link>
            </header>

            <main>
                <section className={styles.hero}>
                    <h2>Organize seus agendamentos com facilidade</h2>

                    <p>
                        Gerencie agendas, horários e atendimentos em um único lugar.
                    </p>

                    <Link to="/schedule" className={styles.link}>
                        <Button variant="primary">
                            Novo Agendamento
                        </Button>
                    </Link>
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