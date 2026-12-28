import { hero } from "../../data/hero";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import styles from "./Hero.module.css";

export const Hero = () => (
  <section className={styles.hero} id="top">
    <div className={styles.photo} />
    <Container>
      <div className={styles.content}>
        <p className={styles.kicker}>Студия ремонта · Шумерля</p>
        <h1>{hero.title}</h1>
        <p className={styles.subtitle}>{hero.subtitle}</p>
        <Button
          onClick={() =>
            document
              .getElementById("request")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          {hero.cta}
          <span>↗</span>
        </Button>
      </div>
      <div className={styles.note}>
        <span>01</span>
        <p>
          Делаем так, чтобы
          <br />
          дома было хорошо
        </p>
      </div>
    </Container>
  </section>
);
