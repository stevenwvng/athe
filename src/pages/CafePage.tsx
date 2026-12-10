import React from "react";
import { Link } from "react-router-dom";
import styles from "./styles/CafePage.module.css";

const CafePage: React.FC = () => (
  <section className={styles.page}>
    <p className={styles.reserveLink}>
      <Link to="/cafe/reserve">Reserve a slot →</Link>
    </p>
  </section>
);

export default CafePage;
