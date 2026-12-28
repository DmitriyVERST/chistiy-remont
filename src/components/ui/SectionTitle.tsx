import styles from "./SectionTitle.module.css";

interface Props {
  eyebrow: string;
  title: string;
  centered?: boolean;
}
export const SectionTitle = ({ eyebrow, title, centered = false }: Props) => (
  <div className={`${styles.heading} ${centered ? styles.centered : ""}`}>
    <span>{eyebrow}</span>
    <h2>{title}</h2>
  </div>
);
