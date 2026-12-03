import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './CodeCard.css';

const CodeCard = () => {
  const fullCode = `const hexacode = {
  mission: "Digitalizar Bolivia",
  techStack: ["React", "Vite"],
  status: "Ready to build"
};`;

  const [displayedCode, setDisplayedCode] = useState("");

  useEffect(() => {
    let isMounted = true;

    const animate = async () => {
      while (isMounted) {
        // Escritura
        for (let i = 0; i <= fullCode.length; i++) {
          if (!isMounted) break;
          setDisplayedCode(fullCode.slice(0, i));
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
        
        // Pausa al terminar de escribir
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        // Borrado
        for (let i = fullCode.length; i >= 0; i--) {
          if (!isMounted) break;
          setDisplayedCode(fullCode.slice(0, i));
          await new Promise((resolve) => setTimeout(resolve, 30));
        }
        
        // Pausa antes de volver a empezar
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    };

    animate();
    return () => { isMounted = false; };
  }, []);

  return (
    <motion.div 
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="card-header">
        <span className="dot red"></span>
        <span className="dot yellow"></span>
        <span className="dot green"></span>
      </div>
      <pre className="code-content">
        <code>
          {displayedCode}
          <motion.span 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
          >|</motion.span>
        </code>
      </pre>
    </motion.div>
  );
};

export default CodeCard;