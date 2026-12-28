import { Container } from "../ui/Container";
import styles from "./Footer.module.css";

export const Footer = () => (
  <footer className={styles.footer} id="contacts">
    <Container>
      <div className={styles.top}>
        <a className={styles.logo} href="#top">
          <span>Ч</span>
          <b>
            Чистый
            <br />
            Ремонт
          </b>
        </a>
        <div>
          <p>г. Шумерля, Чувашская Республика</p>
          <a href="tel:+79000000000">+7 (900) 000-00-00</a>
        </div>
        <p>
          Ежедневно
          <br />
          08:00–20:00
        </p>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 «Чистый Ремонт»</span>
        <span>Ремонт, в котором можно жить</span>
      </div>
    </Container>
  </footer>
);
