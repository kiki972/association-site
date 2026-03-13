import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Les Amis du Parc</h3>
          <p>Protéger et valoriser notre patrimoine naturel local depuis 2010.</p>
          <div className="social-links">
            <a href="#" className="social-link"><Facebook size={20} /></a>
            <a href="#" className="social-link"><Twitter size={20} /></a>
            <a href="#" className="social-link"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Liens rapides</h3>
          <ul className="footer-links">
            <li><Link to="/about">Qui sommes-nous</Link></li>
            <li><Link to="/events">Événements</Link></li>
            <li><Link to="/join">Nous rejoindre</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <ul className="contact-info">
            <li><MapPin size={16} /> 123 Rue du Parc, 75000 Paris</li>
            <li><Phone size={16} /> 01 23 45 67 89</li>
            <li><Mail size={16} /> contact@amisduparc.fr</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Newsletter</h3>
          <p>Restez informé de nos actions</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Votre email" />
            <button type="submit">S'inscrire</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2024 Les Amis du Parc - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;