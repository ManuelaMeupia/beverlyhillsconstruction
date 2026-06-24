import React from 'react';
import '../style/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Colonne 1 - Logo & infos */}
          <div className="footer-col">
            <div className="footer-logo">
              <span className="logo-beverly">BEVERLY HILLS</span>
              <span className="logo-construction">CONSTRUCTION</span>
            </div>
            <p className="footer-description">
              Location d'engins de travaux publics, construction et travaux publics au Cameroun.
            </p>
            <p className="footer-address">
              📍 Denver, Douala – Cameroun
            </p>
          </div>

          {/* Colonne 2 - Liens utiles */}
          <div className="footer-col">
            <h3>Liens rapides</h3>
            <ul>
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#a-propos">À propos</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#engins">Nos engins</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Colonne 3 - Contact */}
          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="footer-contact">
              <li>📞 +237 X XX XX XX</li>
              <li>✉️ contact@beverlyhillsconstruction.cm</li>
              <li>🕒 Lun – Sam : 8h – 17h30</li>
            </ul>
          </div>

          {/* Colonne 4 - Horaires / rapide */}
          <div className="footer-col">
            <h3>Intervention</h3>
            <p>Sur tout le Cameroun</p>
            <p>Devis gratuit sur rendez-vous</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Beverly Hills Construction – Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;