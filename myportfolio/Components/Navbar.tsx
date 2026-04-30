"use client";
import { useEffect, useState } from "react";
import styles from '../styles/navbar.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faClose } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <nav className={styles.navBar_desktop}>
      {/* <div className="flex justify-center gap-6 py-4"> */}
        <a className={styles.nav_links} onClick={()=>scrollToSection('home')}>Home</a>
        <a className={styles.nav_links} onClick={()=>scrollToSection('about')}>About</a>
        <a className={styles.nav_links} onClick={()=>scrollToSection('projects')}>Projects</a>
        <a className={styles.nav_links} onClick={()=>scrollToSection('contact')}>Contact</a>
        <a className={styles.nav_links} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      {/* </div> */}
    </nav>
    <div className={styles.toggle_button_controller} onClick={() => setScrolled(true)}>
    <button >
      <FontAwesomeIcon icon={faBars} className={styles.fa_open_nav} />
    </button>
    </div>
    <nav className={`${styles.navbar_mobile} ${scrolled ? styles.navbar_mobile_toogle : ''}`}>
      {/* <div className="flex justify-center gap-6 py-4"> */}
      <button className={styles.toggle_button_controller_close} onClick={() => setScrolled(false)}>
        <FontAwesomeIcon icon={faClose} className={styles.fa_close_nav} />
      </button>
        <a className={styles.nav_links} onClick={()=> {scrollToSection('home'); setScrolled(false)}}>Home</a>
        <a className={styles.nav_links} onClick={()=> {scrollToSection('about'); setScrolled(false)}}>About</a>
        <a className={styles.nav_links} onClick={()=> {scrollToSection('projects'); setScrolled(false)}}>Projects</a>
        <a className={styles.nav_links} onClick={()=> {scrollToSection('contact'); setScrolled(false)}}>Contact</a>
        <a className={styles.nav_links} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      {/* </div> */}
    </nav>
    </>
  );
}