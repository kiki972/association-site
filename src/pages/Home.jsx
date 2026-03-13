import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Heart, TreePine } from 'lucide-react';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  const stats = [
    { icon: <TreePine size={40} />, number: '150', label: 'Arbres plantés' },
    { icon: <Users size={40} />, number: '200+', label: 'Membres actifs' },
    { icon: <Calendar size={40} />, number: '25', label: 'Événements par an' },
    { icon: <Heart size={40} />, number: '1000+', label: 'Heures de bénévolat' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">
            Ensemble, préservons notre <span className="highlight">patrimoine naturel</span>
          </h1>
          <p className="hero-subtitle">
            Rejoignez une communauté de passionnés qui agissent au quotidien pour protéger et valoriser les espaces verts de notre région.
          </p>
          <div className="hero-buttons">
            <Button variant="primary">
              <Link to="/join">Nous rejoindre</Link>
            </Button>
            <Button variant="outline">
              <Link to="/about">En savoir plus</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission section">
        <div className="container">
          <h2 className="section-title">Notre mission</h2>
          <div className="mission-content">
            <div className="mission-text">
              <p>
                Depuis 2010, Les Amis du Parc œuvre pour la protection et la valorisation des espaces naturels de notre région. Notre association rassemble des citoyens passionnés qui souhaitent agir concrètement pour l'environnement.
              </p>
              <ul className="mission-list">
                <li>✓ Organisation de nettoyages collectifs</li>
                <li>✓ Plantation d'arbres et d'espèces locales</li>
                <li>✓ Sensibilisation du public à l'écologie</li>
                <li>✓ Entretien des sentiers de randonnée</li>
              </ul>
            </div>
            <div className="mission-image">
              <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Parc naturel" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;