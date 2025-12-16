import AgentLogo from "@/components/AgentLogo";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.wrapper}>
      <section className={styles.card}>
        <header className={styles.header}>
          <span className={styles.badge}>Agentic Identity</span>
          <h1 className={styles.title}>Blue Meridian Partners</h1>
          <p className={styles.subtitle}>
            Scalable vector emblem for a business agent collective. Designed to
            evoke trust, motion, and executive clarity.
          </p>
        </header>

        <AgentLogo className={styles.logo} />

        <footer className={styles.meta}>
          <div>
            <h2>Palette</h2>
            <ul>
              <li>#2C7BFF</li>
              <li>#0E3AA8</li>
              <li>#CBD4E3</li>
            </ul>
          </div>
          <div>
            <h2>Usage</h2>
            <p>
              Suitable for corporate branding, executive presentations, and
              premium marketing collateral. Fully responsive and print-ready
              vector.
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}
