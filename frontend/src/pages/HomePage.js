import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code, Users, Server, Globe, Monitor, Clock, CheckCircle, Heart, Headphones } from "lucide-react";
import { mockData } from "../components/mock";

const HomePage = () => {
  const statsRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const handleIntersection = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          
          // Animar números de estadísticas
          if (entry.target.id === 'stats-section') {
            animateStats();
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    if (statsRef.current) observer.observe(statsRef.current);
    if (servicesRef.current) observer.observe(servicesRef.current);

    return () => observer.disconnect();
  }, []);

  const animateStats = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((el, index) => {
      const stat = mockData.stats[index];
      const target = stat.number;
      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current);
      }, 20);
    });
  };

  const getIcon = (iconName) => {
    const icons = {
      Code: Code,
      Users: Users, 
      Server: Server,
      Globe: Globe,
      Monitor: Monitor,
      Clock: Clock,
      CheckCircle: CheckCircle,
      Heart: Heart,
      HeadphonesIcon: Headphones
    };
    const Icon = icons[iconName];
    return Icon ? <Icon size={24} /> : null;
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="hero-content">
              <div className="hero-text fade-in">
                <h1 className="display-huge hero-title">
                  {mockData.company.name}
                </h1>
                <p className="body-large hero-tagline">
                  {mockData.company.tagline}
                </p>
                <p className="body-medium hero-description">
                  {mockData.company.description}
                </p>
                <div className="hero-actions">
                  <Link to="/contacto" className="btn-primary">
                    Comenzar Proyecto
                    <ArrowRight size={20} />
                  </Link>
                  <Link to="/portafolio" className="btn-secondary">
                    Ver Portafolio
                  </Link>
                </div>
              </div>
              
              <div className="hero-visual slide-in-right">
                <div className="tech-grid">
                  <div className="tech-item">
                    <Code size={40} />
                    <span>Desarrollo</span>
                  </div>
                  <div className="tech-item">
                    <Server size={40} />
                    <span>Infraestructura</span>
                  </div>
                  <div className="tech-item">
                    <Globe size={40} />
                    <span>Hosting</span>
                  </div>
                  <div className="tech-item">
                    <Users size={40} />
                    <span>Consultoría</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        id="stats-section"
        ref={statsRef}
        className="stats-section dark-transition"
      >
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="stats-grid">
              {mockData.stats.map((stat, index) => (
                <div key={stat.id} className="stat-card" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="stat-icon">
                    {getIcon(stat.icon)}
                  </div>
                  <div className="stat-content">
                    <h3 className="heading-1">
                      <span className="stat-number">0</span>
                      <span className="stat-suffix">{stat.suffix}</span>
                    </h3>
                    <p className="body-small">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="services-section dark-transition">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="section-header">
              <h2 className="display-medium">Nuestros Servicios</h2>
              <p className="body-large">
                Soluciones tecnológicas completas para hacer crecer tu negocio
              </p>
            </div>
            
            <div className="services-grid">
              {mockData.services.map((service, index) => (
                <div 
                  key={service.id} 
                  className="service-card dark-hover"
                  style={{animationDelay: `${index * 0.15}s`}}
                >
                  <div className="service-icon">
                    {getIcon(service.icon)}
                  </div>
                  <div className="service-content">
                    <h3 className="heading-2">{service.title}</h3>
                    <p className="body-medium">{service.description}</p>
                    <ul className="service-features">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="body-small">{feature}</li>
                      ))}
                    </ul>
                    <div className="service-price">
                      <span className="body-large">{service.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="cta-content">
              <h2 className="display-medium">¿Listo para transformar tu negocio?</h2>
              <p className="body-large">
                Contáctanos hoy y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos
              </p>
              <div className="cta-actions">
                <Link to="/contacto" className="btn-primary">
                  Solicitar Cotización
                  <ArrowRight size={20} />
                </Link>
                <a href={`tel:${mockData.company.phone}`} className="btn-secondary">
                  Llamar Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .homepage {
          background: var(--bg-primary);
        }

        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--bg-primary) 0%, #0a0a0a 100%);
          position: relative;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(0, 255, 209, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 255, 209, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          min-height: 80vh;
          position: relative;
          z-index: 1;
        }

        .hero-text {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .hero-title {
          background: linear-gradient(135deg, var(--brand-primary) 0%, #FFFFFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
        }

        .hero-tagline {
          color: var(--brand-active);
          margin-bottom: 20px;
        }

        .hero-actions {
          display: flex;
          gap: 20px;
          margin-top: 32px;
        }

        .tech-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
        }

        .tech-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 30px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          transition: all 0.3s ease;
          color: var(--text-secondary);
        }

        .tech-item:hover {
          background: rgba(0, 255, 209, 0.1);
          color: var(--brand-primary);
          transform: translateY(-5px);
          border-color: var(--brand-primary);
        }

        .stats-section {
          padding: 100px 0;
          background: var(--bg-secondary);
        }

        .stats-section.animate-in .stat-card {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateY(30px);
        }

        .stat-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-5px);
        }

        .stat-icon {
          color: var(--brand-primary);
          flex-shrink: 0;
        }

        .stat-content h3 {
          margin-bottom: 8px;
          color: var(--text-primary);
        }

        .stat-suffix {
          color: var(--brand-primary);
        }

        .services-section {
          padding: 100px 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-header h2 {
          margin-bottom: 20px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
        }

        .services-section.animate-in .service-card {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .service-card {
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.4s ease;
          opacity: 0;
          transform: translateY(30px);
        }

        .service-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
        }

        .service-icon {
          color: var(--brand-primary);
          margin-bottom: 24px;
        }

        .service-content h3 {
          margin-bottom: 16px;
        }

        .service-content p {
          margin-bottom: 24px;
        }

        .service-features {
          list-style: none;
          margin-bottom: 24px;
        }

        .service-features li {
          padding: 8px 0;
          padding-left: 20px;
          position: relative;
        }

        .service-features li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--brand-primary);
          font-weight: bold;
        }

        .service-price {
          border-top: 1px solid var(--border-subtle);
          padding-top: 20px;
        }

        .service-price span {
          color: var(--brand-primary);
          font-weight: 600;
        }

        .cta-section {
          padding: 100px 0;
          background: var(--bg-secondary);
        }

        .cta-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .cta-content h2 {
          margin-bottom: 24px;
        }

        .cta-content p {
          margin-bottom: 40px;
        }

        .cta-actions {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 60px;
            text-align: center;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .tech-grid {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            padding: 20px;
          }

          .tech-item {
            padding: 20px 10px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .stat-card {
            padding: 30px 20px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .service-card {
            padding: 30px 20px;
          }

          .cta-actions {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;