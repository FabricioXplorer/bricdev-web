import { FaCheckCircle, FaLightbulb } from 'react-icons/fa';
import './Nosotros.css';
import briclogo from '../assets/briclogo.png';

function Nosotros() {
  return (
    <div className="nosotros-container">
      <section className="nosotros-hero">
        <span className="nosotros-badge">QUIÉNES SOMOS</span>
        <h1 className="section-title">
          Sobre <span className="accent">BricDev</span>
        </h1>
        <p className="hero-tagline">
          Desarrollo web y soluciones a medida desde Sucre, Bolivia.
        </p>
      </section>

      <section className="nosotros-content">
        <div className="nosotros-grid">
          <div className="nosotros-text">
            {/* --- MISIÓN --- */}
            <h2>
              Nuestra <span className="accent">Misión</span>
            </h2>
            <p>
              En <strong>BricDev</strong> ayudamos a negocios y emprendimientos de{' '}
              <strong>Sucre</strong> y Bolivia a ordenar sus procesos y tener
              presencia digital funcional. Construimos páginas web, catálogos
              conectados a WhatsApp y sistemas hechos a la medida de cada
              operación.
            </p>

            {/* --- VISIÓN --- */}
            <h2>
              Nuestra <span className="accent">Visión</span>
            </h2>
            <p>
              Ser un aliado tecnológico confiable para comercios, servicios y
              empresas locales, entregando herramientas claras, estables y
              fáciles de usar que acompañen el crecimiento real de cada proyecto
              con el paso del tiempo.
            </p>

            <div className="valores-list">
              <div className="valor-item">
                <FaCheckCircle className="valor-icon" />
                <span>
                  <strong>Calidad:</strong> Código limpio, rápido y pensado para
                  crecer sin rehacer todo.
                </span>
              </div>
              <div className="valor-item">
                <FaCheckCircle className="valor-icon" />
                <span>
                  <strong>Acompañamiento:</strong> Comunicación directa y
                  soporte desde la idea hasta la puesta en marcha.
                </span>
              </div>
              <div className="valor-item">
                <FaLightbulb className="valor-icon" />
                <span>
                  <strong>Tecnología actual:</strong> Trabajamos con React, Vite y
                  Supabase para aplicaciones ágiles y confiables.
                </span>
              </div>
            </div>
          </div>

          <aside className="nosotros-card-side">
  <div className="big-icon-wrap">
    <img src={briclogo} alt="Logo BricDev" className="nosotros-logo-img" />
  </div>
  <h3>
    <span className="brand-bric">Bric</span>
    <span className="brand-dev">Dev</span>
  </h3>
  <p className="side-location">Sucre — Bolivia</p>
  <p className="side-desc">
    Soluciones web y sistemas adaptados al ritmo real de cada negocio.
  </p>
</aside>
        </div>
      </section>
    </div>
  );
}

export default Nosotros;