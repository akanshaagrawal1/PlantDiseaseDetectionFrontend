// homepage.jsx

import React from 'react';
import styles from './HomePageCard.module.css';

const HomePageCard = (props) => {
  return (
    <div className={styles.card}>
      <div className={styles.steps}>
        <h2>Steps to use the app:</h2>
        <ol>
          <li>Unveil the Green Detective: Your Plant's Personal Health Scanner</li>
          <li>Upload or capture a clear image of the plant leaf.</li>
          <li>Let the AI analyze the leaf for disease and severity.</li>
          <li>View the detected disease and severity level instantly.</li>
          <li>Get personalized cure and precaution recommendations.</li>
          <li>Apply the suggestions and monitor your plant's recovery.</li>
        </ol>
      </div>
      {props.children}
    </div>
  );
}

export default HomePageCard;
