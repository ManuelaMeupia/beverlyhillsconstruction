import React, { useEffect, useState } from 'react';
import '../style/Contact.css';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector('.contact-section');
      if (section) {
        const scrollPosition = window.scrollY + 300;
        const sectionTop = section.offsetTop;
        if (scrollPosition >= sectionTop) {
          setIsVisible(true);
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className={`contact-header ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2>Nous contacter</h2>
          <div className="separator"></div>
          <p>Pour tout devis ou renseignement</p>
        </div>
        <div className={`contact-content ${isVisible ? 'fade-in-up delay-1' : 'opacity-0'}`}>
          <div className="contact-info">
            <h3>Nos coordonnées</h3>
            <p>📍 Denver à Douala Cameroun</p>
            <p>📞 +237 X XX XX XX</p>
            <p>✉️ contact@beverlyhillsconstruction.cm</p>
            <p>🕒 Lundi au Samedi 8h 17h30</p>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Nom complet" required />
            <input type="email" placeholder="Email" required />
            <input type="tel" placeholder="Téléphone" />
            <textarea placeholder="Votre message" rows="5" required></textarea>
            <button type="submit" className="btn-submit">Envoyer le message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;