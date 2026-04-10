import { ExternalLink, Code } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'PROLA - Plataforma mobile de Catálogo y Pedidos',
    description: 'Solución digital para gestión comercial B2B: catálogo por categorías, carrito, generación y envío de pedidos por WhatsApp/PDF, panel administrativo, invitación y gestión de usuarios, ofertas programadas y notificaciones push automáticas.',
    tags: ['JS', 'Capacitor', 'Node.js', 'Supabase', 'Firebase', 'Vercel'],
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'GRUPO CHAGALJ – Sitio web con Catálogo y Pedidos',
    description: 'Solución digital orientada a la gestión comercial: catálogo de productos, generación de pedidos y contacto directo con agentes de venta. Plataforma pensada para facilitar la consulta de maquinaria, mejorar la comunicación con clientes y agilizar el proceso comercial.',
    tags: ['TS', 'Next.js', 'React'],
    link: '#',
    github: '#'
  }
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.2rem)', marginBottom: '1.2rem' }}>
            Proyectos destacados
          </h2>
          <div style={{ width: '40px', height: '1px', background: 'var(--border-color)' }}></div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '2rem' }}>
          {projectsData.map((project, index) => (
            <div key={project.id} className={`glass-panel animate-fade-in`} style={{ animationDelay: `${0.1 * (index + 1)}s`, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.2rem', color: 'var(--text-main)', letterSpacing: '-0.02em', fontWeight: '700' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', minHeight: '80px', fontSize: '1rem', lineHeight: '1.6' }}>
                {project.description}
              </p>
              
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ 
                    fontSize: '0.7rem', 
                    fontWeight: '600', 
                    padding: '0.4rem 0.8rem', 
                    background: 'transparent', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '4px', 
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
