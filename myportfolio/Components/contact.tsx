'use client';
import styles from '../styles/contact.module.css'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faMobile, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

export default function Contact() {
    return (
        <section id="contact" className={styles.contact_section}>
            <h1 className={styles.contact_header}>Contact Me</h1>

            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.contact_container}
            >
                <p className={styles.contact_info}><FontAwesomeIcon icon={faEnvelope} /> shaunakshet04@gmail.com</p>
                <p className={styles.contact_info}><FontAwesomeIcon icon={faLinkedin} /> Shaunak Shet</p>
                <p className={styles.contact_info}><FontAwesomeIcon icon={faMobile} /> +91 9370158409</p>
            </motion.div>
        </section>
    )

}