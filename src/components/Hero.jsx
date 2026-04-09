import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="section hero-section" id="hero">
      <div className="container hero-container animate-fade-in">
        <div className="hero-content">
          <p className="hero-subtitle">¡Hola! Soy</p>
          <h1 className="hero-title">
            Tiago A. <span className="gradient-text">Bernardis</span>
          </h1>
          <h2 className="hero-role">Desarrollador de Software</h2>
          <p className="hero-description">
            Especializado en la creación de soluciones digitales sólidas en frontend y backend, con foco en productos eficientes, escalables y bien diseñados.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              Ver Proyectos <ArrowRight size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contáctame
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
