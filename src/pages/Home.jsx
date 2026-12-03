// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCode, FaArrowRight, FaWhatsapp, 
  FaReact, FaNodeJs, FaDatabase, FaMobileAlt,
  FaChevronRight, FaGithub, FaBolt, FaGlobe
} from 'react-icons/fa';
import './Home.css';
import briclogo from '../assets/briclogo.png';

function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="home-container">
      
      {/* --- 1. SECCIÓN HERO --- */}
      <motion.section 
        className="hero-section"
        translate="no"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-content">
          {/* --- IDENTIDAD VERTICAL BRICDEV --- */}
          <motion.div 
            className="hero-brand-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Coloca aquí tu isotipo en formato PNG transparente o SVG */}
           <img
              src={briclogo}
              alt="Isotipo BricDev"
              className="hero-logo-vertical"
            />
            <h1 className="hero-title">
              <span className="brand-bric">Bric</span>
              <span className="brand-dev">Dev</span>
            </h1>
          </motion.div>

          <p className="hero-tagline">
            Páginas Web Profesionales  <span className="separator">|</span> Catálogos Digitales <span className="separator">|</span> Software a Medida
          </p>
          
          <div className="hero-btns">
            <Link to="/servicios" className="btn-primary">Ver Soluciones</Link>
            <Link to="/contactos" className="btn-secondary">Hablemos</Link>
          </div>
        </div>
      </motion.section>

      {/* --- 2. BANNER DE CONFIANZA --- */}
      <motion.div 
        className="trust-banner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }} 
      >
        <p>La solución digital exacta para cada etapa de tu negocio.</p>
      </motion.div>

      {/* --- 3. RESUMEN DE SERVICIOS --- */}
      <section className="home-summary">
        <motion.div 
          className="summary-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }} 
        >
          <motion.div className="summary-card" variants={fadeInUp}>
            <FaGlobe className="summary-icon" />
            <div className="card-tag">Sitios Web</div>
            <h3>Presencia Digital</h3>
            <p>Páginas modernas, ultra rápidas y 100% adaptables a cualquier dispositivo móvil.</p>
            <Link to="/servicios" className="summary-link">Ver planes <FaArrowRight /></Link>
          </motion.div>

          <motion.div className="summary-card" variants={fadeInUp}>
            <FaWhatsapp className="summary-icon" />
            <div className="card-tag">Ventas Online</div>
            <h3>Catálogo Digital</h3>
            <p>Tu tienda en internet con carrito de compras y recepción de pedidos directo a tu WhatsApp.</p>
            <Link to="/servicios" className="summary-link">Ver catálogo <FaArrowRight /></Link>
          </motion.div>

          <motion.div className="summary-card" variants={fadeInUp}>
            <FaCode className="summary-icon" />
            <div className="card-tag">Ingeniería</div>
            <h3>Software a Medida</h3>
            <p>Desarrollo exclusivo desde cero para automatizar procesos y optimizar el trabajo de tu equipo.</p>
            <Link to="/servicios" className="summary-link">Consultar <FaArrowRight /></Link>
          </motion.div>
        </motion.div>
      </section>

      {/* --- 4. NUESTRO PROCESO --- */}
      <section className="work-process">
        <motion.h2 className="section-title" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}>
          Nuestro <span className="accent">Proceso</span>
        </motion.h2>
        <motion.div className="process-grid" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
          {[
            { num: '01', title: 'Análisis', desc: 'Entendemos tu necesidad de negocio.' },
            { num: '02', title: 'Desarrollo', desc: 'Construimos con código limpio y ágil.' },
            { num: '03', title: 'Despliegue', desc: 'Lanzamos y monitoreamos tu éxito.' }
          ].map((step, i) => (
            <motion.div key={i} className="process-step" variants={fadeInUp}>
              <div className="step-number">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 5. ESTADÍSTICAS --- */}
      <motion.section className="stats-section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}>
        <div className="stats-grid">
          <div className="stat-item"><h2>+95%</h2><p>Eficiencia Operativa</p></div>
          <div className="stat-item"><h2>24/7</h2><p>Servicio en la Nube</p></div>
          <div className="stat-item"><h2>100%</h2><p>Código Escalable</p></div>
        </div>
      </motion.section>

      {/* --- 6. TECH STACK --- */}
      <section className="tech-stack">
        <motion.h2 className="section-title" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}>
          Tecnologías de <span className="accent">Vanguardia</span>
        </motion.h2>
        <motion.div className="tech-icons" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
          <motion.div className="tech-item" variants={fadeInUp}><div className="tech-icon-multi"><FaReact className="tech-icon" /><FaBolt className="tech-icon-mini" /></div><span>React / Vite</span></motion.div>
          <motion.div className="tech-item" variants={fadeInUp}><FaNodeJs className="tech-icon" /><span>Node.js</span></motion.div>
          <motion.div className="tech-item" variants={fadeInUp}><FaDatabase className="tech-icon" /><span>SQL / Supabase</span></motion.div>
          <motion.div className="tech-item" variants={fadeInUp}><FaMobileAlt className="tech-icon" /><span>PWA</span></motion.div>
          <motion.div className="tech-item" variants={fadeInUp}><FaGithub className="tech-icon" /><span>Git / DEPLOY</span></motion.div>
        </motion.div>
      </section>

     {/* --- 7. PREGUNTAS FRECUENTES --- */}
      <section className="faq-section">
        <motion.h2 
          className="section-title" 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: false, amount: 0.5 }} 
          transition={{ duration: 0.6 }}
        >
          Preguntas <span className="accent">Frecuentes</span>
        </motion.h2>

        <motion.div 
          className="faq-grid" 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.div className="faq-item" variants={fadeInUp}>
            <h4><FaChevronRight className="faq-bullet" /> ¿Páginas Web o Plataformas?</h4>
            <p>Las páginas web presentan tu marca e informan a tus clientes; las plataformas y sistemas organizan procesos, usuarios y datos de tu negocio.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4><FaChevronRight className="faq-bullet" /> ¿Cómo funciona un Catálogo Digital con WhatsApp?</h4>
            <p>Tus clientes exploran productos, arman su carrito y envían el detalle del pedido directo a tu WhatsApp para coordinar entrega y pago.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4><FaChevronRight className="faq-bullet" /> ¿Puedo pedir cambios o nuevas funciones a futuro?</h4>
            <p>Sí, desarrollamos de forma modular para que puedas crecer y sumar nuevas herramientas sin empezar de cero.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4><FaChevronRight className="faq-bullet" /> ¿Ofrecen soporte y mantenimiento?</h4>
            <p>Sí, brindamos acompañamiento, correcciones y mejoras continuas para que tu sitio o sistema siga operando sin contratiempos.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* --- 8. CIERRE CON CTA --- */}
      <motion.section className="final-cta" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: false, amount: 0.5 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <div className="cta-box">
          <h2>Llevemos tu Proyecto al <span className="accent">Siguiente Nivel</span></h2>
          <p>Cuéntame qué necesita tu negocio y armamos una propuesta clara a tu medida.</p>
          <Link to="/contactos" className="btn-primary large">Empezar mi Proyecto</Link>
        </div>
      </motion.section>

      {/* --- 9. FOOTER --- */}
      <motion.footer className="home-footer" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}>
        <div className="footer-line"></div>
        <p>© 2026 BRICDEV | Ingeniería de Software</p>
        <p className="footer-location">Sucre - Bolivia</p>
      </motion.footer>
    </div>
  );
}

export default Home;