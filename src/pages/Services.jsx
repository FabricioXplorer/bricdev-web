import { Link } from 'react-router-dom';
import {
  FaGlobe,
  FaWhatsapp,
  FaCode,
  FaLayerGroup,
  FaCheck,
  FaServer,
  FaMobileAlt,
  FaIdCard,
} from 'react-icons/fa';
import './Services.css';

function Services() {
  const allPlans = [
    {
      title: 'Página Web Express',
      icon: <FaGlobe />,
      price: 'Desde 1,500 Bs',
      subtitle: 'PRESENCIA RÁPIDA Y CLARA EN INTERNET',
      features: [
        'Diseño moderno y fluido en una sola página (One-Page).',
        'Secciones esenciales: Inicio, Nosotros, Servicios y Contacto.',
        'Botón de acción con enlace directo a tu WhatsApp para captar clientes.',
      ],
      accent: 'naranja',
    },
    {
      title: 'Web Corporativa',
      icon: <FaLayerGroup />,
      price: 'Desde 2,500 Bs',
      subtitle: 'ORDEN Y ESTRUCTURA PARA TU NEGOCIO',
      features: [
        'Formato multi-sección para presentar servicios, proyectos o galerías.',
        'Estructura clara para que tus clientes encuentren información rápido.',
        'Canales de atención conectados directo a tu WhatsApp.',
      ],
      accent: 'naranja',
      recommended: true,
    },
    {
      title: 'Catálogo Digital',
      icon: <FaWhatsapp />,
      price: 'Desde 3,000 Bs',
      subtitle: 'VENTAS Y PEDIDOS DIRECTO POR WHATSAPP',
      features: [
        'Galería de productos organizada por categorías.',
        'Carrito de compras interactivo para tus clientes.',
        'Envío de pedidos estructurados directo a tu WhatsApp sin comisiones.',
      ],
      accent: 'premium',
    },
    {
      title: 'Sistemas a Medida',
      icon: <FaCode />,
      price: 'Cotizar',
      subtitle: 'GESTIÓN Y AUTOMATIZACIÓN A TU MEDIDA',
      features: [
        'Desarrollo exclusivo desde cero según los procesos de tu negocio.',
        'Control de registros, usuarios, reservas o flujos internos.',
        'Herramientas pensadas para reducir tareas manuales de tu equipo.',
      ],
      accent: 'naranja',
    },
  ];

  return (
    <div className="services-container">
      <header className="services-header">
        <span className="services-badge">PLANES Y SOLUCIONES</span>
        <h2 className="services-title">
          Nuestras <span className="accent">Soluciones</span>
        </h2>
        <p className="services-subtitle">
          Opciones claras y adaptables para mostrar tu marca, vender por
          WhatsApp o sistematizar la operación de tu negocio.
        </p>
      </header>

      {/* Grid de Tarjetas */}
      <div className="plans-grid">
        {allPlans.map((plan, index) => (
          <div
            key={index}
            className={`plan-card ${plan.accent} ${
              plan.recommended ? 'recommended' : ''
            }`}
          >
            {plan.recommended && <div className="badge">MÁS ELEGIDO</div>}

            <div className="plan-card-header">
              <div className="plan-icon">{plan.icon}</div>
              <h3>{plan.title}</h3>
            </div>

            <p className="plan-subtitle">{plan.subtitle}</p>

            <div className="price">
              <span className="amount">{plan.price}</span>
            </div>

            <ul className="features-list">
              {plan.features.map((f, i) => (
                <li key={i}>
                  <FaCheck className="check" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contactos"
              state={{ planSeleccionado: plan.title }}
              className={`btn-plan ${plan.accent === 'premium' ? 'premium-btn' : ''}`}
            >
              {plan.price === 'Cotizar' ? 'Solicitar Cotización' : 'Me interesa'}
            </Link>
          </div>
        ))}
      </div>

      {/* SECCIÓN EXTERNA: Infraestructura, Dominio y Optimización Móvil */}
      <section className="infrastructure-details">
        <div className="infra-card">
          <div className="infra-icon">
            <FaMobileAlt />
          </div>
          <h4>Diseño Adaptable (Mobile-First)</h4>
          <p>
            Cada página, catálogo o sistema se construye para verse y funcionar
            bien en <strong>celulares, tablets y computadoras</strong>, donde la
            mayoría de tus clientes van a revisarlo.
          </p>
        </div>

        <div className="infra-card">
          <div className="infra-icon">
            <FaServer />
          </div>
          <h4>Despliegue y Estabilidad en la Nube</h4>
          <p>
            Nos encargamos de dejar tu aplicación publicada y configurada en
            entornos confiables, con buena velocidad de carga y respaldo de
            datos.
          </p>
        </div>

        <div className="infra-card">
          <div className="infra-icon">
            <FaIdCard />
          </div>
          <h4>Dominio Propio y Control de tu Marca</h4>
          <p>
            Puedes empezar con un enlace de prueba o usar tu propio{' '}
            <strong>dominio (.com / .bo)</strong>. Si adquieres dominio propio,
            te ayudamos con la configuración para que quede a nombre de tu
            negocio.
          </p>
        </div>
      </section>

      <footer className="rubros-footer">
        <p>
          Soluciones orientadas a:{' '}
          <span>
            Hotelería • Comercio • Tiendas y Catálogos • Clínicas • Servicios •
            Emprendimientos
          </span>
        </p>
      </footer>
    </div>
  );
}

export default Services;