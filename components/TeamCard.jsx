import React from 'react';
import styles from './TeamCard.module.css';

const TeamCard = () => {
  return (
    <div className={styles.card}>
      <h2>About Our Team Members</h2>
      <p>Our project is under the supervision of Faculties <b> <u>Ajay Kumar Suri and Kimmi Verma.</u></b></p>
      <ul>
        <li><strong>Akansha Agrawal:</strong> Full Stack Development</li>
      </ul>
    </div>
  );
};

export default TeamCard;
