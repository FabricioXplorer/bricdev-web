import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaExternalLinkAlt,
  FaWhatsapp,
  FaGlobe,
  FaLaptopCode,
  FaShoppingBag,
  FaCheckCircle,
} from 'react-icons/fa';
import './Portafolio.css';

const proyectosData = [
  {
    id: 1,
    titulo: 'Plataforma de Reservas y Gestión Hotelera',
    categoria: 'Sistemas Web',
    icono: <FaLaptopCode />,
    descripcion:
      'Sistema web con paneles separados para administración y recepción, control de disponibilidad de habitaciones, registro de huéspedes y automatización de confirmaciones.',
    resultados: [
      'Control centralizado de reservas y habitaciones',
      'Roles diferenciados para administrador y recepción',
      'Notificaciones automáticas por WhatsApp',
    ],
    tecnologias: ['React', 'Supabase', 'WhatsApp API'],
    demoUrl: '', // Si tienes enlace en vivo, ponlo aquí; si queda vacío, muestra botón de consulta
    imagen: '', // Opcional: ruta a captura ej. '/proyectos/hostal.png'
  },
  {
    id: 2,
    titulo: 'Catálogo Digital con Carrito a WhatsApp',
    categoria: 'Catálogos Digitales',
    icono: <FaShoppingBag />,
    descripcion:
      'Tienda web autoadministrable donde los clientes exploran productos por categoría, arman su pedido en el carrito y lo envían listo al WhatsApp del negocio sin comisiones.',
    resultados: [
      'Panel administrativo para actualizar precios y stock',
      'Pedidos estructurados directo a WhatsApp',
      'Diseño rápido adaptado a celulares',
    ],
    tecnologias: ['React', 'Vite', 'Supabase'],
    demoUrl: '',
    imagen: '',
  },
  {
    id: 3,
    titulo: 'Sitio Web Corporativo y Landing Comercial',
    categoria: 'Sitios Web',
    icono: <FaGlobe />,
    descripcion:
      'Página web profesional orientada a conversión, con presentación clara de servicios, preguntas frecuentes, optimización de velocidad y contacto directo.',
    resultados: [
      'Carga rápida en dispositivos móviles',
      'Estructura clara para captar consultas',
      'Identidad visual alineada a la marca',
    ],
    tecnologias: ['React', 'CSS Moderno', 'Vercel'],
    demoUrl: '',
    imagen: '',
  },
];

const categorias = ['Todos', 'Sitios Web', 'Catálogos Digitales', 'Sistemas Web'];

function Portafolio() {
  const [filtroActivo, setFiltroActivo] = useState('Todos');

  const proyectosFiltrados =
    filtroActivo === 'Todos'
      ? proyectosData
      : proyectosData.filter((p) => p.categoria === filtroActivo);

  return (
    <div className="portfolio-container">
      {/* --- CABECERA --- */}
      <section className="portfolio-hero">
        <motion.div
          className="portfolio-hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="portfolio-badge">CASOS Y SOLUCIONES REALES</span>
          <h1>
            Nuestro <span className="accent">Portafolio</span>
          </h1>
          <p>
            Proyectos diseñados y desarrollados a medida para resolver necesidades
            concretas de negocios, comercios y empresas.
          </p>

          {/* Filtros por categoría */}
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

      {/* --- GRILLA DE PROYECTOS --- */}
      <section className="portfolio-grid-section">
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
              {/* Vista previa / Banner visual del proyecto */}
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

              {/* Contenido de la tarjeta */}
              <div className="project-body">
                <h3>{proyecto.titulo}</h3>
                <p className="project-desc">{proyecto.descripcion}</p>

                <ul className="project-highlights">
                  {proyecto.resultados.map((item, index) => (
                    <li key={index}>
                      <FaCheckCircle className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech">
                  {proyecto.tecnologias.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
  {proyecto.demoUrl ? (
    <a
      href={proyecto.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-project-primary"
    >
      Ver Demo <FaExternalLinkAlt />
    </a>
  ) : (
    <Link
      to="/contactos"
      state={{ planSeleccionado: `Demo de ${proyecto.titulo}` }}
      className="btn-project-primary"
    >
      Solicitar Demo <FaWhatsapp />
    </Link>
  )}
</div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="portfolio-cta">
        <div className="portfolio-cta-box">
          <h2>
            ¿Quieres una solución similar para <span className="accent">tu negocio</span>?
          </h2>
          <p>
            Cuéntame qué proceso deseas mejorar o qué proyecto tienes en mente y
            armamos una propuesta clara.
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