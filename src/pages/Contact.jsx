import { useLocation } from 'react-router-dom';
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa';
import './Contact.css';

function Contact() {
  const location = useLocation();
  const planSeleccionado = location.state?.planSeleccionado || 'Información General';

  const handleWhatsApp = (plan = planSeleccionado) => {
    // Reemplaza por tu número real en formato internacional sin "+" ni espacios (ej. 5917XXXXXXXX)
    const phone = '591XXXXXXXX';
    const message = `Hola BricDev! Me gustaría consultar sobre: ${plan}.`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="contact-container">
      <div className="contact-content">
        <header className="contact-header">
          <span className="contact-badge">CONTACTO DIRECTO</span>
          <h2 className="contact-title">
            ¿Listo para <span className="accent">Empezar?</span>
          </h2>
          <p className="contact-subtitle">
            Conversemos sobre tu web, catálogo o sistema y veamos cómo resolverlo
            para tu negocio.
          </p>

          {location.state?.planSeleccionado && (
            <div className="selected-plan-banner">
              Consulta enfocada en: <strong>{location.state.planSeleccionado}</strong>
            </div>
          )}
        </header>

        <div className="contact-grid">
          {/* Tarjeta principal de WhatsApp */}
          <div
            className="contact-card whatsapp-card"
            onClick={() => handleWhatsApp(planSeleccionado)}
          >
            <div className="whatsapp-icon-wrap">
              <FaWhatsapp className="contact-icon-main" />
            </div>
            <h3>Chat Directo por WhatsApp</h3>
            <p>
              Escríbeme para coordinar detalles, resolver dudas o pedir una
              cotización rápida.
            </p>
            <button
              type="button"
              className="btn-contact"
              onClick={(e) => {
                e.stopPropagation();
                handleWhatsApp(planSeleccionado);
              }}
            >
              Enviar Mensaje
            </button>
          </div>

          {/* Lista de información de contacto */}
          <div className="contact-info-list">
            <div className="info-item">
              <div className="info-icon-box">
                <FaEnvelope className="info-icon" />
              </div>
              <div className="info-text">
                <h4>Correo Electrónico</h4>
                <a href="mailto:contacto@bricdev.com">contacto@bricdev.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-box">
                <FaMapMarkerAlt className="info-icon" />
              </div>
              <div className="info-text">
                <h4>Ubicación</h4>
                <p>Sucre, Bolivia</p>
              </div>
            </div>

            <div className="social-links-container">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;