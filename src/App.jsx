// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Services from './pages/Services';
import Portafolio from './pages/Portafolio';
import Contact from './pages/Contact';
import Nosotros from './pages/Nosotros';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar /> {/* <-- El Navbar va aquí, fuera de Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/contactos" element={<Contact />} />
        <Route path="/nosotros" element={<Nosotros />} />
      </Routes>
    </Router>
  );
}

export default App;