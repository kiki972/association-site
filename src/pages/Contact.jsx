import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici, vous enverriez les données à votre backend
    console.log('Message envoyé:', formData);
    alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
  };

  return (
    <div className="contact">
      <section className="page-header">
        <div className="container">
          <h1>Contactez-nous</h1>
          <p>Une question ? N'hésitez pas à nous écrire</p>
        </div>
      </section>

      <section className="contact-content section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Nos coordonnées</h2>
              
              <div className="info-cards">
                <div className="info-card">
                  <MapPin size={24} />
                  <div>
                    <h3>Adresse</h3>
                    <p>123 Rue du Parc<br />75000 Paris</p>
                  </div>
                </div>

                <div className="info-card">
                  <Phone size={24} />
                  <div>
                    <h3>Téléphone</h3>
                    <p>01 23 45 67 89</p>
                  </div>
                </div>

                <div className="info-card">
                  <Mail size={24} />
                  <div>
                    <h3>Email</h3>
                    <p>contact@amisduparc.fr</p>
                  </div>
                </div>

                <div className="info-card">
                  <Clock size={24} />
                  <div>
                    <h3>Horaires</h3>
                    <p>Lun-Ven: 9h-12h, 14h-18h</p>
                  </div>
                </div>
              </div>

              <div className="map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937594!2d2.292292615509614!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1654512345678!5m2!1sfr!2sfr"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Carte"
                ></iframe>
              </div>
            </div>

            <div className="contact-form">
              <h2>Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Sujet *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <Button type="submit" variant="primary">
                  Envoyer le message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;