import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from "lucide-react";
import { mockData } from "../components/mock";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Resetear formulario después de 3 segundos
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: ""
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="contact-hero-content fade-in">
              <h1 className="display-large">Contactanos</h1>
              <p className="body-large">
                ¿Tienes un proyecto en mente? Nos encantaría conocer tus ideas 
                y ayudarte a convertirlas en realidad. Contáctanos para una 
                consulta gratuita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="dark-container">
          <div className="dark-content-container">
            <div className="contact-grid">
              {/* Contact Info */}
              <div className="contact-info slide-in-left">
                <h2 className="heading-1">Información de Contacto</h2>
                <p className="body-medium">
                  Estamos aquí para ayudarte. Ponte en contacto con nosotros 
                  a través de cualquiera de estos medios.
                </p>

                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="method-icon">
                      <Phone size={24} />
                    </div>
                    <div className="method-info">
                      <h4 className="heading-3">Teléfono</h4>
                      <p className="body-medium">{mockData.company.phone}</p>
                      <p className="body-small">Lunes a Viernes, 9:00 - 18:00</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="method-icon">
                      <Mail size={24} />
                    </div>
                    <div className="method-info">
                      <h4 className="heading-3">Email</h4>
                      <p className="body-medium">{mockData.company.email}</p>
                      <p className="body-small">Respuesta en menos de 24 horas</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="method-icon">
                      <MapPin size={24} />
                    </div>
                    <div className="method-info">
                      <h4 className="heading-3">Ubicación</h4>
                      <p className="body-medium">{mockData.company.address}</p>
                      <p className="body-small">Reuniones por cita previa</p>
                    </div>
                  </div>
                </div>

                <div className="response-time">
                  <div className="response-icon">
                    <Clock size={20} />
                  </div>
                  <div className="response-text">
                    <h5 className="heading-3">Tiempo de Respuesta</h5>
                    <p className="body-small">
                      Respondemos a todas las consultas en un máximo de 2 horas 
                      durante horario laboral.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="contact-form-container slide-in-right">
                <div className="form-header">
                  <h2 className="heading-1">Envíanos un Mensaje</h2>
                  <p className="body-medium">
                    Completa el formulario y nos pondremos en contacto contigo 
                    lo antes posible.
                  </p>
                </div>

                {submitted ? (
                  <div className="success-message">
                    <div className="success-icon">
                      <CheckCircle size={48} />
                    </div>
                    <h3 className="heading-2">¡Mensaje Enviado!</h3>
                    <p className="body-medium">
                      Gracias por contactarnos. Nos pondremos en contacto contigo 
                      en las próximas 2 horas.
                    </p>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">
                          Nombre Completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                          placeholder="Tu nombre completo"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="email" className="form-label">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="+52 (55) 1234-5678"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="company" className="form-label">
                          Empresa
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="service" className="form-label">
                        Servicio de Interés
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option value="">Selecciona un servicio</option>
                        <option value="desarrollo-software">Desarrollo de Software</option>
                        <option value="consultoria-it">Consultoría IT</option>
                        <option value="venta-hardware">Venta de Hardware</option>
                        <option value="hosting">Hosting Web</option>
                        <option value="vps">Servidores VPS</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">
                        Mensaje *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="form-textarea"
                        required
                        rows="5"
                        placeholder="Cuéntanos sobre tu proyecto o consulta..."
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-primary submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="spinner"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          Enviar Mensaje
                          <Send size={20} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          background: var(--bg-primary);
        }

        .contact-hero {
          padding: 100px 0;
          background: linear-gradient(135deg, var(--bg-primary) 0%, #0a0a0a 100%);
        }

        .contact-hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .contact-hero-content h1 {
          margin-bottom: 32px;
          background: linear-gradient(135deg, var(--brand-primary) 0%, #FFFFFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-content {
          padding: 100px 0;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        .contact-info {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          padding: 40px;
        }

        .contact-info h2 {
          margin-bottom: 16px;
        }

        .contact-info > p {
          margin-bottom: 40px;
          color: var(--text-secondary);
        }

        .contact-methods {
          margin-bottom: 40px;
        }

        .contact-method {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 32px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          transition: all 0.3s ease;
        }

        .contact-method:hover {
          background: rgba(0, 255, 209, 0.1);
          border-color: var(--brand-primary);
        }

        .method-icon {
          color: var(--brand-primary);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .method-info h4 {
          margin-bottom: 8px;
        }

        .method-info p:first-of-type {
          margin-bottom: 4px;
          color: var(--text-primary);
        }

        .method-info p:last-of-type {
          color: var(--text-muted);
        }

        .response-time {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 24px;
          background: rgba(0, 255, 209, 0.1);
          border: 1px solid var(--brand-primary);
        }

        .response-icon {
          color: var(--brand-primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .response-text h5 {
          margin-bottom: 8px;
          color: var(--brand-primary);
        }

        .contact-form-container {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          backdrop-filter: blur(10px);
          padding: 40px;
        }

        .form-header {
          margin-bottom: 40px;
        }

        .form-header h2 {
          margin-bottom: 16px;
        }

        .form-header p {
          color: var(--text-secondary);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-label {
          font-size: 16px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .form-input,
        .form-select,
        .form-textarea {
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--border-subtle);
          border-radius: 0px;
          color: var(--text-primary);
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--brand-primary);
          background: rgba(0, 255, 209, 0.1);
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: var(--text-muted);
        }

        .form-select {
          cursor: pointer;
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          width: 100%;
          margin-top: 16px;
          position: relative;
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid currentColor;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .success-message {
          text-align: center;
          padding: 60px 40px;
        }

        .success-icon {
          color: var(--brand-primary);
          margin-bottom: 24px;
        }

        .success-message h3 {
          margin-bottom: 16px;
          color: var(--brand-primary);
        }

        .success-message p {
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .contact-info,
          .contact-form-container {
            padding: 30px 20px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .contact-method {
            padding: 16px;
          }

          .response-time {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;