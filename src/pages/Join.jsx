import React, { useState } from 'react';
import Button from '../components/Button';
import './Join.css';

const Join = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    membership: 'individual',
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
    console.log('Formulaire soumis:', formData);
    alert('Merci pour votre inscription ! Nous vous contacterons bientôt.');
  };

  return (
    <div className="join">
      <section className="page-header">
        <div className="container">
          <h1>Nous rejoindre</h1>
          <p>Devenez acteur de la protection de l'environnement</p>
        </div>
      </section>

      <section className="join-content section">
        <div className="container">
          <div className="join-grid">
            <div className="join-info">
              <h2>Pourquoi nous rejoindre ?</h2>
              <ul className="benefits-list">
                <li>✓ Participer à des actions concrètes pour l'environnement</li>
                <li>✓ Rencontrer des personnes partageant les mêmes valeurs</li>
                <li>✓ Bénéficier de formations et d'ateliers</li>
                <li>✓ Recevoir notre newsletter mensuelle</li>
                <li>✓ Participer à nos événements exclusifs</li>
              </ul>

              <div className="membership-types">
                <h3>Types d'adhésion</h3>
                <div className="membership-card">
                  <h4>Individuel - 20€/an</h4>
                  <p>Pour une personne souhaitant s'impliquer</p>
                </div>
                <div className="membership-card">
                  <h4>Famille - 35€/an</h4>
                  <p>Pour toute la famille (2 adultes et enfants)</p>
                </div>
                <div className="membership-card">
                  <h4>Bienfaiteur - 50€/an</h4>
                  <p>Soutien renforcé à nos actions</p>
                </div>
              </div>
            </div>

            <div className="join-form">
              <h2>Formulaire d'adhésion</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="firstName">Prénom *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Nom *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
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
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="membership">Type d'adhésion *</label>
                  <select
                    id="membership"
                    name="membership"
                    value={formData.membership}
                    onChange={handleChange}
                    required
                  >
                    <option value="individual">Individuel - 20€/an</option>
                    <option value="family">Famille - 35€/an</option>
                    <option value="supporter">Bienfaiteur - 50€/an</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (optionnel)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <Button type="submit" variant="primary">
                  Envoyer ma demande
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Join;