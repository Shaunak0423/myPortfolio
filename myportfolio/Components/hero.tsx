"use client";
import styles from '../styles/heroPage.module.css'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons/faReact';
import { faPython } from '@fortawesome/free-brands-svg-icons/faPython';
import { faNodeJs } from '@fortawesome/free-brands-svg-icons/faNodeJs';
import { faJs } from '@fortawesome/free-brands-svg-icons/faJs';

const techIcons = [
  { icon: faReact, color: "#61dbfb", name: "React" },
  { icon: faPython, color: "#3776ab", name: "Python" },
  { icon: faNodeJs, color: "#68a063", name: "Node.js" },
  { icon: faJs, color: "#f7df1e", name: "JavaScript" },
];

export default function Hero() {
  const [iconIndex, setIconIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIconIndex((prevIndex) => (prevIndex + 1) % techIcons.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  const activeIconData = techIcons[iconIndex];

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.backgroundGlow}></div>

      <div className={styles.heroTitleContainer}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.heroTitle}
        >
          Shaunak Shet
        </motion.h1>

        <div className={styles.iconSwapWrapper}>
          <AnimatePresence mode="wait">
            <motion.div
              key={iconIndex}
              initial={{ opacity: 0, x: -20, rotate: -15 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: 20, rotate: 15 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              style={{ color: activeIconData.color }}
              aria-label={activeIconData.name}
            >
              <FontAwesomeIcon icon={activeIconData.icon} size="2x" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={styles.heroSubtitle}
      >
        Building scalable web apps with React, Next.js & Django
      </motion.p>
    </section>
  );
}