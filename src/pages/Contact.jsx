import { useLocation } from 'react-router-dom';
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,

} from 'react-icons/fa';
import './Contact.css';

// Reemplaza por tu número real de Bolivia: 591 + 8 dígitos (sin "+" ni espacios)
const WHATSAPP_PHONE = '59177116311';

function Contact() {
  const location = useLocation();
  const planSeleccionado =
    location.state?.planSeleccionado || 'Información General';

  const handleWhatsApp = (plan = planSeleccionado) => {
    const cleanPhone = WHATSAPP_PHONE.replace(/\D/g, '');
    const topic = typeof plan === 'string' ? plan : planSeleccionado;
    const message = `Hola BricDev! Me gustaría consultar sobre: ${topic}.`;
    const url = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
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
              Consulta enfocada en:{' '}
              <strong>{location.state.planSeleccionado}</strong>
            </div>
          )}
        </header>

        <div className="contact-grid">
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

          <div className="contact-info-list">
            <div className="info-item">
              <div className="info-icon-box">
                <FaEnvelope className="info-icon" />
              </div>
              <div className="info-text">
                <h4>Correo Electrónico</h4>
                <a href="mailto:bricdev.bo@gmail.com">bricdev.bo@gmail.com</a>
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;