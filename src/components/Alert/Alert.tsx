import type { ReactNode } from "react";
import styles from "./Alert.module.css";

export default function Alert({ children }: { children: ReactNode }) {
  return <div className={styles.alert}>{children}</div>;
}

//se puede crear un type aparte o poner children react node
