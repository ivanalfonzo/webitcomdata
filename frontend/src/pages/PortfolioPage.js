import React, { useState } from "react";
import { ExternalLink, Calendar, Tag } from "lucide-react";
import { mockData } from "../components/mock";

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  
  const categories = ["Todos", "Desarrollo Web", "Software Personalizado", "Consultoría IT", "Desarrollo Móvil"];
  
  const filteredProjects = selectedCategory === "Todos" 
    ? mockData.portfolio 
    : mockData.portfolio.filter(project => project.category === selectedCategory);

  return (
    <div className="portfolio-page">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="portfolio-hero-content fade-in">
              <h1 className="display-large">Nuestro Portafolio</h1>
              <p className="body-large">
                Descubre algunos de los proyectos más destacados que hemos 
                desarrollado para nuestros clientes, cada uno diseñado para 
                resolver desafíos específicos y generar resultados excepcionales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="filter-container">
              <h3 className="heading-2">Filtrar por categoría:</h3>
              <div className="filter-buttons">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-section">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="projects-grid">
              {filteredProjects.map((project, index) => (
                <div 
                  key={project.id} 
                  className="project-card dark-hover"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <button className="project-view-btn">
                        <ExternalLink size={20} />
                        Ver Proyecto
                      </button>
                    </div>
                  </div>
                  
                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-category">
                        <Tag size={16} />
                        {project.category}
                      </span>
                      <span className="project-year">
                        <Calendar size={16} />
                        {project.year}
                      </span>
                    </div>
                    
                    <h3 className="heading-2">{project.title}</h3>
                    <p className="body-medium">{project.description}</p>
                    
                    <div className="project-technologies">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredProjects.length === 0 && (
              <div className="no-projects">
                <p className="body-large">
                  No se encontraron proyectos para la categoría seleccionada.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="portfolio-stats">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="stats-content">
              <h2 className="display-medium">Resultados que hablan por sí solos</h2>
              <div className="stats-grid">
                <div className="stat-item">
                  <h3 className="heading-1">150+</h3>
                  <p className="body-medium">Proyectos Completados</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-1">95%</h3>
                  <p className="body-medium">Clientes Satisfechos</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-1">24/7</h3>
                  <p className="body-medium">Soporte Técnico</p>
                </div>
                <div className="stat-item">
                  <h3 className="heading-1">5+</h3>
                  <p className="body-medium">Años de Experiencia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .portfolio-page {
          background: var(--bg-primary);
        }

        .portfolio-hero {
          padding: 100px 0;
          background: linear-gradient(135deg, var(--bg-primary) 0%, #0a0a0a 100%);
        }

        .portfolio-hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .portfolio-hero-content h1 {
          margin-bottom: 32px;
          background: linear-gradient(135deg, var(--brand-primary) 0%, #FFFFFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .filter-section {
          padding: 60px 0;
          background: var(--bg-secondary);
        }

        .filter-container {
          text-align: center;
        }

        .filter-container h3 {
          margin-bottom: 32px;
        }

        .filter-buttons {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 12px 24px;
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 0px;
          font-size: 16px;
          font-weight: 400;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          background: rgba(0, 255, 209, 0.1);
          color: var(--brand-primary);
          border-color: var(--brand-primary);
        }

        .filter-btn.active {
          background: var(--brand-primary);
          color: #000000;
          border-color: var(--brand-primary);
        }

        .projects-section {
          padding: 100px 0;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 40px;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.4s ease;
          overflow: hidden;
        }

        .project-card:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-10px);
        }

        .project-image {
          position: relative;
          overflow: hidden;
          height: 250px;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.1);
        }

        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-card:hover .project-overlay {
          opacity: 1;
        }

        .project-view-btn {
          background: var(--brand-primary);
          color: #000000;
          border: none;
          padding: 12px 24px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .project-view-btn:hover {
          background: var(--brand-active);
          transform: scale(1.05);
        }

        .project-content {
          padding: 30px;
        }

        .project-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          font-size: 14px;
        }

        .project-category,
        .project-year {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
        }

        .project-category {
          color: var(--brand-primary);
        }

        .project-content h3 {
          margin-bottom: 16px;
        }

        .project-content p {
          margin-bottom: 24px;
          color: var(--text-secondary);
        }

        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-tag {
          background: rgba(0, 255, 209, 0.2);
          color: var(--brand-primary);
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 500;
          border: 1px solid var(--brand-primary);
        }

        .no-projects {
          text-align: center;
          padding: 60px 0;
        }

        .portfolio-stats {
          padding: 100px 0;
          background: var(--bg-secondary);
        }

        .stats-content {
          text-align: center;
        }

        .stats-content h2 {
          margin-bottom: 60px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }

        .stat-item {
          padding: 40px 20px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .stat-item:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
          transform: translateY(-5px);
        }

        .stat-item h3 {
          color: var(--brand-primary);
          margin-bottom: 12px;
        }

        @media (max-width: 768px) {
          .filter-buttons {
            justify-content: center;
          }

          .filter-btn {
            font-size: 14px;
            padding: 10px 16px;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .project-card {
            margin: 0 20px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default PortfolioPage;