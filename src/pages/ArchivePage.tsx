import React from "react";
import { Link } from "react-router-dom";
import { editions } from "../data/editions";
import styles from "./styles/ArchivePage.module.css";

const ArchivePage: React.FC = () => (
  <section className={styles.page}>
    <h1 className={styles.visuallyHidden}>Archive</h1>
    <ul className={styles.list}>
      {editions.map((edition) => (
        <li key={edition}>
          <Link to={`/archive/${edition}`} className={styles.link}>
            {edition}
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default ArchivePage;
