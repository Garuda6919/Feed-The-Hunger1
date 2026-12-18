import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Trash2, 
  HeartHandshake, 
  Leaf, 
  TrendingDown,
  Mail,
  Phone,
  Linkedin,
  Github,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { awarenessSlides, awarenessCards, hungerFacts, teamMembers } from '../mockData';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredTeamMember, setHoveredTeamMember] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % awarenessSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % awarenessSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + awarenessSlides.length) % awarenessSlides.length);
  };

  const iconMap = {
    'trash-2': Trash2,
    'heart-handshake': HeartHandshake,
    'leaf': Leaf,
    'trending-down': TrendingDown
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-video-background">
          <div className="animated-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
            <div className="shape shape-5"></div>
          </div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Don't Waste, Donate.
            <span className="hero-highlight">Feed The Hunger</span>
          </h1>
          <p className="hero-subtitle">
            Connect surplus food with those in need. Together we can fight hunger and reduce food waste.
          </p>
          <div className="hero-cta">
            <Button asChild size="lg" className="cta-primary">
              <Link to="/donate">Donate Food</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="cta-secondary">
              <Link to="/request">Request Food</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="carousel-section">
        <div className="container">
          <h2 className="section-title">Awareness & Impact</h2>
          <div className="carousel-container">
            <button 
              className="carousel-button carousel-button-prev" 
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="carousel-slides">
              {awarenessSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`carousel-slide ${index === currentSlide ? 'carousel-slide-active' : ''}`}
                >
                  <div className="carousel-content">
                    <div className="carousel-stat">{slide.stat}</div>
                    <h3 className="carousel-title">{slide.title}</h3>
                    <p className="carousel-description">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              className="carousel-button carousel-button-next" 
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>

            <div className="carousel-indicators">
              {awarenessSlides.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-indicator ${index === currentSlide ? 'carousel-indicator-active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="awareness-section">
        <div className="container">
          <h2 className="section-title">Understanding the Crisis</h2>
          <div className="awareness-grid">
            {awarenessCards.map((card) => {
              const IconComponent = iconMap[card.icon];
              return (
                <Card key={card.id} className="awareness-card">
                  <CardContent className="awareness-card-content">
                    <div className="awareness-icon">
                      <IconComponent size={32} />
                    </div>
                    <h3 className="awareness-card-title">{card.title}</h3>
                    <p className="awareness-card-description">{card.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Hunger by Numbers</h2>
          <div className="stats-grid">
            {hungerFacts.map((fact) => (
              <div key={fact.id} className="stat-card">
                <div className="stat-number">{fact.number}</div>
                <div className="stat-label">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Our Team</h2>
          <p className="team-subtitle">Meet the passionate individuals behind Feed The Hunger</p>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <Card 
                key={member.id} 
                className="team-card"
                onMouseEnter={() => setHoveredTeamMember(member.id)}
                onMouseLeave={() => setHoveredTeamMember(null)}
              >
                <CardContent className="team-card-content">
                  <div className="team-avatar">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  
                  <div className={`team-details ${hoveredTeamMember === member.id ? 'team-details-visible' : ''}`}>
                    <p className="team-bio">{member.bio}</p>
                    <div className="team-contact">
                      <a href={`mailto:${member.email}`} className="team-contact-item">
                        <Mail size={16} />
                      </a>
                      <a href={`tel:${member.phone}`} className="team-contact-item">
                        <Phone size={16} />
                      </a>
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-contact-item">
                        <Linkedin size={16} />
                      </a>
                      <a href={member.github} target="_blank" rel="noopener noreferrer" className="team-contact-item">
                        <Github size={16} />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;