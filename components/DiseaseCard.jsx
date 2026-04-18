import React from 'react';
import styles from './DiseaseCard.module.css';

const DiseaseCard = (props) => {


  return (
    <div className={styles.container}>
      <img className={styles.image} src={props.image} alt={`Disease: ${props.diseaseType}`} />
      <div className={styles.info}>
        <p className={styles.diseaseType}>Disease Type: {props.diseaseType}</p>
        <p
          className={styles.severity}
          style={{
            color:
              props.severity === "Severe"
                ? "red"
                : props.severity === "Moderate"
                  ? "orange"
                  : "green",
            fontWeight: "bold"
          }}
        >
          Severity: {props.severity}
        </p>

      </div>
    </div>
  );
}
export default DiseaseCard;