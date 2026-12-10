import React from "react";
import { EditionId } from "../../data/editions";
import styles from "../../pages/styles/EditionPage.module.css";
import Edition01 from "./Edition01";

const editionComponents: Record<EditionId, React.ComponentType> = {
  "01": Edition01,
};

const EditionView: React.FC<{ edition: EditionId }> = ({ edition }) => {
  const EditionComponent = editionComponents[edition];

  return (
    <div className={styles.edition}>
      <h1 className={styles.visuallyHidden}>athe {edition}</h1>
      <header className={styles.editionNav}>
        <p>{edition}</p>
      </header>

      <div className={styles.editionContent}>
        <EditionComponent />
      </div>
    </div>
  );
};

export default EditionView;
