import React from "react";
import { Award, Target, Eye, Users } from "lucide-react";
import { mockData } from "../components/mock";

const AboutPage = () => {
  const currentYear = new Date().getFullYear();
  const yearsInBusiness = currentYear - mockData.company.years;

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="about-hero-content fade-in">
              <h1 className="display-large">Sobre Nosotros</h1>
              <p className="body-large">
                Con más de {yearsInBusiness} años de experiencia, somos una empresa especializada 
                en brindar soluciones tecnológicas integrales que impulsan el crecimiento 
                de nuestros clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="mv-grid">
              <div className="mv-card slide-in-left">
                <div className="mv-icon">
                  <Target size={40} />
                </div>
                <h3 className="heading-2">Nuestra Misión</h3>
                <p className="body-medium">
                  Proporcionar soluciones tecnológicas innovadoras y personalizadas 
                  que permitan a las empresas optimizar sus procesos, aumentar su 
                  eficiencia y alcanzar sus objetivos de negocio.
                </p>
              </div>

              <div className="mv-card slide-in-right">
                <div className="mv-icon">
                  <Eye size={40} />
                </div>
                <h3 className="heading-2">Nuestra Visión</h3>
                <p className="body-medium">
                  Ser la empresa líder en México en consultoría IT y desarrollo de software, 
                  reconocida por nuestra excelencia técnica, innovación constante y 
                  compromiso con el éxito de nuestros clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="section-header">
              <h2 className="display-medium">Nuestros Valores</h2>
              <p className="body-large">
                Los principios que guían cada proyecto y decisión en ITCOMDATA
              </p>
            </div>

            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <Award size={32} />
                </div>
                <h4 className="heading-3">Excelencia</h4>
                <p className="body-small">
                  Nos comprometemos a entregar soluciones de la más alta calidad, 
                  superando las expectativas de nuestros clientes.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <Users size={32} />
                </div>
                <h4 className="heading-3">Colaboración</h4>
                <p className="body-small">
                  Trabajamos en equipo, tanto internamente como con nuestros clientes, 
                  para lograr resultados excepcionales.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <Target size={32} />
                </div>
                <h4 className="heading-3">Innovación</h4>
                <p className="body-small">
                  Adoptamos las últimas tecnologías y metodologías para ofrecer 
                  soluciones vanguardistas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="section-header">
              <h2 className="display-medium">Nuestro Equipo</h2>
              <p className="body-large">
                Profesionales expertos comprometidos con tu éxito
              </p>
            </div>

            <div className="team-grid">
              {mockData.team.map((member, index) => (
                <div 
                  key={member.id} 
                  className="team-card dark-hover"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="team-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-info">
                    <h4 className="heading-3">{member.name}</h4>
                    <p className="body-small team-position">{member.position}</p>
                    <p className="body-small team-bio">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="section-header">
              <h2 className="display-medium">Lo que dicen nuestros clientes</h2>
              <p className="body-large">
                La satisfacción de nuestros clientes es nuestra mayor recompensa
              </p>
            </div>

            <div className="testimonials-grid">
              {mockData.testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  className="testimonial-card"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="testimonial-content">
                    <p className="body-medium">"{testimonial.content}"</p>
                  </div>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} />
                    <div className="author-info">
                      <h5 className="heading-3">{testimonial.name}</h5>
                      <p className="body-small">{testimonial.position}</p>
                      <p className="body-small author-company">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          background: var(--bg-primary);
        }

        .about-hero {
          padding: 100px 0;
          background: linear-gradient(135deg, var(--bg-primary) 0%, #0a0a0a 100%);
        }

        .about-hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .about-hero-content h1 {
          margin-bottom: 32px;
          background: linear-gradient(135deg, var(--brand-primary) 0%, #FFFFFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .mission-vision {
          padding: 100px 0;
          background: var(--bg-secondary);
        }

        .mv-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .mv-card {
          text-align: center;
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .mv-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-10px);
        }

        .mv-icon {
          color: var(--brand-primary);
          margin-bottom: 24px;
        }

        .mv-card h3 {
          margin-bottom: 20px;
        }

        .values-section {
          padding: 100px 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .section-header h2 {
          margin-bottom: 20px;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }

        .value-card {
          text-align: center;
          padding: 40px 30px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .value-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-5px);
        }

        .value-icon {
          color: var(--brand-primary);
          margin-bottom: 20px;
        }

        .value-card h4 {
          margin-bottom: 16px;
        }

        .team-section {
          padding: 100px 0;
          background: var(--bg-secondary);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
        }

        .team-card {
          text-align: center;
          padding: 40px 30px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .team-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
        }

        .team-image {
          margin-bottom: 24px;
        }

        .team-image img {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--brand-primary);
        }

        .team-info h4 {
          margin-bottom: 8px;
        }

        .team-position {
          color: var(--brand-primary);
          margin-bottom: 16px;
          font-weight: 500;
        }

        .team-bio {
          color: var(--text-muted);
        }

        .testimonials-section {
          padding: 100px 0;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
        }

        .testimonial-card {
          padding: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .testimonial-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-5px);
        }

        .testimonial-content {
          margin-bottom: 30px;
        }

        .testimonial-content p {
          font-style: italic;
          color: var(--text-secondary);
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .testimonial-author img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--brand-primary);
        }

        .author-info h5 {
          margin-bottom: 4px;
        }

        .author-company {
          color: var(--brand-primary);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .mv-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .values-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .team-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .testimonial-card {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutPage;