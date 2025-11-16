import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header({ onLoginClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>C</span>
          <span className={styles.logoText}>Company</span>
        </div>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/trips" className={styles.navLink}>
            Trips
          </Link>
          <Link to="/about" className={styles.navLink}>
            About
          </Link>
          <Link to="/contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>

        <button className={styles.authButton} onClick={onLoginClick}>
          LOGIN · SIGNUP
        </button>
      </div>
    </header>
  );
}
