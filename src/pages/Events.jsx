import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';
import './Events.css';

const Events = () => {
  const events = [
    {
      title: 'Nettoyage du parc central',
      date: '15 juin 2024',
      time: '9h - 12h',
      location: 'Parc central',
      description: 'Rejoignez-nous pour une matinée de nettoyage du parc.',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Atelier plantation d\'arbres',
      date: '22 juin 2024',
      time: '14h - 17h',
      location: 'Bois de Vincennes',
      description: 'Apprenez à planter et entretenir des arbres.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Sortie nature guidée',
      date: '29 juin 2024',
      time: '10h - 15h',
      location: 'Forêt de Fontainebleau',
      description: 'Découvrez la faune et la flore locales.',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="events">
      <section className="page-header">
        <div className="container">
          <h1>Nos événements</h1>
          <p>Participez à nos actions et rencontrez notre communauté</p>
        </div>
      </section>

      <section className="events-list section">
        <div className="container">
          <div className="events-grid">
            {events.map((event, index) => (
              <div key={index} className="event-card">
                <img src={event.image} alt={event.title} />
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <p className="event-description">{event.description}</p>
                  <div className="event-details">
                    <div className="event-detail">
                      <Calendar size={18} />
                      <span>{event.date}</span>
                    </div>
                    <div className="event-detail">
                      <Clock size={18} />
                      <span>{event.time}</span>
                    </div>
                    <div className="event-detail">
                      <MapPin size={18} />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Button variant="primary">S'inscrire</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;