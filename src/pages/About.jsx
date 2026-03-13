import React from 'react';
import './About.css';

const About = () => {
  const team = [
    { name: 'Marie Dupont', role: 'Présidente', image: 'https://images.lecho.be/view?iid=Elvis:1HgX-cWsq4m9PaHEqMSCbZ&context=ONLINE&ratio=16/9&width=640&u=1655754597000' },
    { name: 'Jean Martin', role: 'Trésorier', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { name: 'Sophie Bernard', role: 'Secrétaire', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="about">
      <section className="page-header">
        <div className="container">
          <h1>Qui sommes-nous</h1>
          <p>Découvrez notre histoire et notre équipe</p>
        </div>
      </section>

      <section className="history section">
        <div className="container">
          <h2 className="section-title">Notre histoire</h2>
          <div className="history-content">
            <p>
              L'aventure des Amis du Parc a commencé en 2010, lorsqu'un groupe de voisins s'est réuni pour protester contre un projet d'urbanisation menaçant leur parc local. Leur mobilisation a non seulement sauvé le parc, mais a également donné naissance à une association dynamique qui ne cesse de grandir.
            </p>
            <p>
              Aujourd'hui, nous comptons plus de 200 membres actifs et organisons régulièrement des événements pour sensibiliser le public à l'importance de préserver notre environnement.
            </p>
          </div>
        </div>
      </section>

      <section className="team section">
        <div className="container">
          <h2 className="section-title">Notre équipe</h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <img src={member.image} alt={member.name} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;