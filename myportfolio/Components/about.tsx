'use client';
import styles from '../styles/about.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faNodeJs, faPython, faPostgresql } from '@fortawesome/free-brands-svg-icons';
import { motion } from 'framer-motion';
import { faLock } from '@fortawesome/free-solid-svg-icons';

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <motion.h1 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className={styles.aboutTitle}>
        About Me
      </motion.h1>

      <motion.p 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className={styles.aboutDescription}>
        Results-driven Software Developer experienced in building scalable web
        applications using React, Next.js, Django, and REST APIs.
      </motion.p>
    <div className={styles.skillsContainer}>
      <h3 className={styles.skillsTitle}>Skills</h3>
      <ul className={styles.skillsList}>
        <li className={styles.skill_list_item}>React.js <FontAwesomeIcon icon={faReact} /></li>
        <li className={styles.skill_list_item}>Next.js <FontAwesomeIcon icon={faReact} /></li>
        <li className={styles.skill_list_item}>Django & DRF <FontAwesomeIcon icon={faPython} /></li>
        <li className={styles.skill_list_item}>PostgreSQL <FontAwesomeIcon icon={faPostgresql} /></li>
        <li className={styles.skill_list_item}>Docker (basic) <FontAwesomeIcon icon={faDocker} /></li>
        <li className={styles.skill_list_item}>JWT Authentication <FontAwesomeIcon icon={faLock} /></li>
        <li className={styles.skill_list_item}>Node JS <FontAwesomeIcon icon={faNodeJs} /></li>

      </ul>
      </div>
    </section>
  );
}