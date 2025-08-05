import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { mockData } from "./mock";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="footer-grid">
              {/* Company Info */}
              <div className="footer-section">
                <h3 className="heading-2 footer-title">
                  {mockData.company.name}
                </h3>
                <p className="body-medium footer-description">
                  {mockData.company.description}
                </p>
                <div className="footer-contact">
                  <div className="contact-item">
                    <Phone size={16} />
                    <span>{mockData.company.phone}</span>
                  </div>
                  <div className="contact-item">
                    <Mail size={16} />
                    <span>{mockData.company.email}</span>
                  </div>
                  <div className="contact-item">
                    <MapPin size={16} />
                    <span>{mockData.company.address}</span>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="footer-section">
                <h4 className="heading-3 footer-section-title">Servicios</h4>
                <ul className="footer-links">
                  <li><a href="#desarrollo">Desarrollo de Software</a></li>
                  <li><a href="#consultoria">Consultoría IT</a></li>
                  <li><a href="#hardware">Venta de Hardware</a></li>
                  <li><a href="#hosting">Hosting Web</a></li>
                  <li><a href="#vps">Servidores VPS</a></li>
                </ul>
              </div>

              {/* Company */}
              <div className="footer-section">
                <h4 className="heading-3 footer-section-title">Empresa</h4>
                <ul className="footer-links">
                  <li><Link to="/nosotros">Nosotros</Link></li>
                  <li><Link to="/portafolio">Portafolio</Link></li>
                  <li><Link to="/contacto">Contacto</Link></li>
                  <li><a href="#blog">Blog</a></li>
                  <li><a href="#careers">Carreras</a></li>
                </ul>
              </div>

              {/* Support */}
              <div className="footer-section">
                <h4 className="heading-3 footer-section-title">Soporte</h4>
                <ul className="footer-links">
                  <li><a href="#help">Centro de Ayuda</a></li>
                  <li><a href="#docs">Documentación</a></li>
                  <li><a href="#status">Estado del Sistema</a></li>
                  <li><a href="#privacy">Política de Privacidad</a></li>
                  <li><a href="#terms">Términos de Servicio</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="footer-bottom-content">
              <div className="footer-copyright">
                <p className="body-small">
                  © {currentYear} {mockData.company.name}. Todos los derechos reservados.
                </p>
              </div>
              
              <div className="footer-social">
                <a href="#linkedin" className="social-link">LinkedIn</a>
                <a href="#twitter" className="social-link">Twitter</a>
                <a href="#facebook" className="social-link">Facebook</a>
                <a href="#instagram" className="social-link">Instagram</a>
              </div>

              <button className="scroll-to-top" onClick={scrollToTop}>
                <ArrowUp size={20} />
                <span>Volver Arriba</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          background: var(--bg-primary);
          border-top: 1px solid var(--border-subtle);
          margin-top: auto;
        }

        .footer-main {
          padding: 80px 0 40px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 60px;
        }

        .footer-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .footer-title {
          color: var(--brand-primary);
          margin-bottom: 0;
        }

        .footer-description {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-secondary);
          font-size: 14px;
        }

        .contact-item svg {
          color: var(--brand-primary);
          flex-shrink: 0;
        }

        .footer-section-title {
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
          padding: 4px 0;
        }

        .footer-links a:hover {
          color: var(--brand-primary);
          padding-left: 8px;
        }

        .footer-bottom {
          padding: 24px 0;
          border-top: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02);
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-copyright p {
          color: var(--text-muted);
          margin: 0;
        }

        .footer-social {
          display: flex;
          gap: 24px;
        }

        .social-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          color: var(--brand-primary);
          transform: translateY(-2px);
        }

        .scroll-to-top {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 0px;
          padding: 8px 16px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .scroll-to-top:hover {
          background: var(--brand-primary);
          color: #000000;
          border-color: var(--brand-primary);
          transform: translateY(-2px);
        }

        .scroll-to-top svg {
          transition: transform 0.3s ease;
        }

        .scroll-to-top:hover svg {
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr;
            gap: 40px;
          }

          .footer-section:last-child {
            grid-column: span 3;
          }
        }

        @media (max-width: 768px) {
          .footer-main {
            padding: 60px 0 30px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .footer-section:last-child {
            grid-column: span 1;
          }

          .footer-bottom {
            padding: 20px 0;
          }

          .footer-bottom-content {
            flex-direction: column;
            text-align: center;
            gap: 16px;
          }

          .footer-social {
            order: -1;
          }

          .scroll-to-top {
            width: 100%;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .contact-item {
            font-size: 13px;
          }

          .footer-links a {
            font-size: 13px;
          }

          .social-link {
            font-size: 13px;
          }

          .scroll-to-top {
            font-size: 13px;
            padding: 10px 16px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;