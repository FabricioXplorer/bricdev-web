import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaEye,
  FaWhatsapp,
  FaGlobe,
  FaLaptopCode,
  FaShoppingBag,
  FaCheckCircle,
  FaLayerGroup,
} from 'react-icons/fa';
import './Portafolio.css';

const proyectosData = [
  {
    id: 1,
    demoKey: 'hotel',
    titulo: 'Plataforma de Reservas y Gestión Hotelera',
    categoria: 'Sistemas Web',
    icono: <FaLaptopCode />,
    descripcion:
      'Demo base de sistema administrativo con paneles separados por rol, control de disponibilidad, registro de clientes y automatización de confirmaciones.',
    resultados: [
      'Control centralizado de disponibilidad y registros',
      'Roles diferenciados (administración y operación)',
      'Adaptable a hoteles, clínicas, talleres o reservas',
    ],
    imagen: '',
  },
  {
    id: 2,
    demoKey: 'catalog',
    titulo: 'Catálogo Digital con Carrito a WhatsApp',
    categoria: 'Catálogos Digitales',
    icono: <FaShoppingBag />,
    descripcion:
      'Demo base de tienda web autoadministrable donde los clientes filtran productos, arman su pedido en el carrito y lo envían listo a WhatsApp sin comisiones.',
    resultados: [
      'Panel administrativo para actualizar precios y stock',
      'Pedidos estructurados directo a WhatsApp',
      'Adaptable a tiendas, skincare, ropa, gastronomía o repuestos',
    ],
    imagen: '',
  },
  {
    id: 3,
    demoKey: 'landing',
    titulo: 'Sitio Web Corporativo y Landing Comercial',
    categoria: 'Sitios Web',
    icono: <FaGlobe />,
    descripcion:
      'Demo base de página web orientada a conversión, con estructura clara de servicios, preguntas frecuentes, carga rápida y contacto directo.',
    resultados: [
      'Carga rápida en dispositivos móviles y escritorio',
      'Estructura clara para captar consultas',
      'Adaptable a empresas, profesionales, academias o marcas',
    ],
    imagen: '',
  },
];

const categorias = [
  'Todos',
  'Sitios Web',
  'Catálogos Digitales',
  'Sistemas Web',
];

const rubrosAdaptables = [
  'Hotelería y Turismo',
  'Tiendas y Comercios',
  'Salud y Estética',
  'Gastronomía y Cafeterías',
  'Educación y Academias',
  'Talleres y Servicios Técnicos',
  'Consultoras y Empresas',
];

function Portafolio() {
  const [filtroActivo, setFiltroActivo] = useState('Todos');
  const navigate = useNavigate();

  const proyectosFiltrados =
    filtroActivo === 'Todos'
      ? proyectosData
      : proyectosData.filter((p) => p.categoria === filtroActivo);

  const handleVerDemo = (demoKey) => {
    navigate('/demos', { state: { demoInicial: demoKey } });
  };

  return (
    <div className="portfolio-container">
      <section className="portfolio-hero">
        <motion.div
          className="portfolio-hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="portfolio-badge">DEMOS INTERACTIVOS Y SOLUCIONES BASE</span>
          <h1>
            Nuestro <span className="accent">Portafolio</span>
          </h1>
          <p>
            Explora nuestras soluciones base funcionales. Todos estos proyectos
            son <strong>demos adaptables a medida</strong> según las reglas,
            identidad y necesidades de <strong>cualquier rubro o negocio</strong>.
          </p>

          <div className="portfolio-filters">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${filtroActivo === cat ? 'active' : ''}`}
                onClick={() => setFiltroActivo(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="portfolio-grid-section">
        <div
          style={{
            maxWidth: '1140px',
            margin: '0 auto 24px',
            padding: '14px 18px',
            borderRadius: '14px',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#142654',
            }}
          >
            <FaLayerGroup style={{ color: '#00a8d6' }} />
            <span>
              Nota: Los datos mostrados son de demostración; cada sistema se
              personaliza para rubros como:
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {rubrosAdaptables.map((rubro) => (
              <span
                key={rubro}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                }}
              >
                {rubro}
              </span>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {proyectosFiltrados.map((proyecto) => (
            <motion.article
              key={proyecto.id}
              className="project-card"
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="project-preview">
                {proyecto.imagen ? (
                  <img
                    src={proyecto.imagen}
                    alt={proyecto.titulo}
                    className="project-img"
                  />
                ) : (
                  <div className="project-placeholder">
                    <div className="placeholder-icon">{proyecto.icono}</div>
                    <span>{proyecto.categoria}</span>
                  </div>
                )}
                <span className="project-category-pill">{proyecto.categoria}</span>
              </div>

              <div className="project-body">
                <h3>{proyecto.titulo}</h3>
                <p className="project-desc">{proyecto.descripcion}</p>

                <ul className="project-highlights">
                  {proyecto.resultados.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                <button
                  type="button"
                  onClick={() => handleVerDemo(proyecto.demoKey)}
                  className="btn-project-primary"
                >
                  Probar Demo <FaEye />
                </button>

                <Link
                  to="/contactos"
                  state={{ planSeleccionado: `Adaptación de ${proyecto.titulo}` }}
                  className="btn-project-secondary"
                >
                  Adaptar <FaWhatsapp />
                </Link>
              </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="portfolio-cta">
        <div className="portfolio-cta-box">
          <h2>
            ¿Tu negocio es de otro rubro y quieres una{' '}
            <span className="accent">solución así</span>?
          </h2>
          <p>
            Cuéntame qué proceso deseas automatizar o digitalizar y adaptamos la
            estructura exacta a tu flujo de trabajo.
          </p>
          <Link to="/contactos" className="btn-cta-orange">
            Cotizar mi Proyecto
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Portafolio;