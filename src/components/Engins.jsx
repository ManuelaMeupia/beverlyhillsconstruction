import React, { useEffect, useState } from 'react';
import '../style/Engins.css';

const Engins = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector('.engins');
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
    <section id="engins" className="engins">
      <div className="container">
        <div className={`section-header ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2>Notre parc d engins</h2>
          <div className="separator"></div>
          <p>Des machines puissantes et bien entretenues</p>
        </div>
        <div className="engins-grid">
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-1' : 'opacity-0'}`}>
            <div className="engin-icon">🚜</div>
            <h3>Bulldozer</h3>
            <p>Caterpillar D6 pour terrassement lourd et gros chantiers</p>
          </div>
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-2' : 'opacity-0'}`}>
            <div className="engin-icon">⛏️</div>
            <h3>Pelle hydraulique</h3>
            <p>Hitachi ZX210 21 tonnes pour excavation et fondations</p>
          </div>
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-3' : 'opacity-0'}`}>
            <div className="engin-icon">📦</div>
            <h3>Compacteur</h3>
            <p>Bomag BW120 pour le roulage et les assises de routes</p>
          </div>
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-4' : 'opacity-0'}`}>
            <div className="engin-icon">🛣️</div>
            <h3>Niveleuse</h3>
            <p>Caterpillar 120H pour le nivellement des pistes et routes</p>
          </div>
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-5' : 'opacity-0'}`}>
            <div className="engin-icon">🚛</div>
            <h3>Camion benne</h3>
            <p>Mercedes 2628 20m³ pour l évacuation des matériaux</p>
          </div>
          <div className={`engin-card ${isVisible ? 'fade-in-up delay-6' : 'opacity-0'}`}>
            <div className="engin-icon">🔧</div>
            <h3>Tractopelle</h3>
            <p>JCB 3CX polyvalent pour tous les chantiers</p>
          </div>
        </div>
        <div className={`engins-info ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <p>Location avec ou sans opérateur qualifié</p>
          <p>Livraison possible sur tout le Cameroun depuis notre base de Denver à Douala</p>
        </div>
      </div>
    </section>
  );
};

export default Engins;