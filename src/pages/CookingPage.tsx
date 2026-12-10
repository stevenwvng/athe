import React from "react";
import { Link } from "react-router-dom";
import { dishes } from "../data/dishes";
import styles from "./styles/CookingPage.module.css";

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

const CookingPage: React.FC = () => {
  return (
    <div className={styles.grid}>
      {dishes.map((dish) => (
        <Link
          key={dish.id}
          to={`/life/cooking/${dish.id}`}
          className={styles.card}
        >
          <div className={styles.thumb}>
            {isVideo(dish.src) ? (
              <video src={dish.src} loop muted autoPlay playsInline />
            ) : (
              <img src={dish.src} alt={dish.name} />
            )}
          </div>
          <p>{dish.name}</p>
        </Link>
      ))}
    </div>
  );
};

export default CookingPage;
