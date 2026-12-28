import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import styles from "./Header.module.css";

export const Header = () => (
  <header className={styles.header}>
    <Container>
      <div className={styles.inner}>
        <a className={styles.logo} href="#top">
          <span>Ч</span>
          <b>
            Чистый
            <br />
            Ремонт
          </b>
        </a>
        <nav className={styles.nav} aria-label="Основная навигация">
          <a href="#services">Услуги</a>
          <a href="#steps">Этапы</a>
          <a href="#reviews">Отзывы</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className={styles.phone} href="tel:+79000000000">
          +7 (900) 000-00-00
        </a>
        <Button
          className={styles.headerButton}
          onClick={() =>
            document
              .getElementById("request")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Оставить заявку
        </Button>
      </div>
    </Container>
  </header>
);
