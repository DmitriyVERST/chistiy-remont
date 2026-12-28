import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import styles from "./Button.module.css";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
}
export const Button = ({
  children,
  variant = "solid",
  className = "",
  ...props
}: PropsWithChildren<Props>) => (
  <button
    className={`${styles.button} ${styles[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);
