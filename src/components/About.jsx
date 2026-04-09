export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div style={{ marginBottom: '4rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.04em' }}>
            Un poco sobre <span className="gradient-text">mí</span>
          </h2>
          <div style={{ width: '80px', height: '5px', background: 'var(--accent-blue)', borderRadius: '10px' }}></div>
        </div>
        
        <div className="glass-panel animate-fade-in stagger-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '2.5rem', maxWidth: '1000px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              ¡Hola! Soy Tiago A. Bernardis, desarrollador con base en Argentina. Me especializo en la creación de soluciones digitales sólidas, trabajando tanto en frontend como en backend, con foco en productos eficientes, escalables y bien diseñados.
            </p>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              He desarrollado aplicaciones web, de escritorio y mobile para Android e iOS, utilizando tecnologías como JavaScript, React, Node.js, TypeScript, Python, Flutter y Next.js. También tengo experiencia en manejo de bases de datos, control de versiones con Git y GitHub, e integración de agentes de IA para optimizar procesos y funcionalidades.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Además, trabajo con n8n para automatizar workflows e integrar distintos servicios y sistemas, lo que me permite agilizar procesos, reducir tareas manuales y conectar aplicaciones de forma eficiente.
            </p>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Actualmente curso la Licenciatura en Ciencia de Datos, lo que me permite complementar el desarrollo con un enfoque analítico y orientado a la toma de decisiones basada en datos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
