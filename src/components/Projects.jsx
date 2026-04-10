import { ExternalLink, Code } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'PROLA - Plataforma mobile de Catálogo y Pedidos',
    description: 'Solución digital para gestión comercial B2B: catálogo por categorías, carrito, generación y envío de pedidos por WhatsApp/PDF, panel administrativo, invitación y gestión de usuarios, ofertas programadas y notificaciones push automáticas.',
    tags: ['JavaScript', 'Capacitor', 'Node.js (Serverless)', 'Supabase', 'Firebase FCM', 'Vercel'],
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'GRUPO CHAGALJ – Sitio web con Catálogo y Pedidos',
    description: 'Solución digital orientada a la gestión comercial: catálogo de productos, generación de pedidos y contacto directo con agentes de venta. Plataforma pensada para facilitar la consulta de maquinaria, mejorar la comunicación con clientes y agilizar el proceso comercial.',
    tags: ['TypeScript', 'Next.js', 'React'],
    link: '#',
    github: '#'
  }
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: 'clamp(2.8rem, 6vw, 4rem)', marginBottom: '1.5rem' }}>
            Proyectos <span className="gradient-text">Destacados</span>
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--accent-gold)' }}></div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '2rem' }}>
          {projectsData.map((project, index) => (
            <div key={project.id} className={`glass-panel animate-fade-in`} style={{ animationDelay: `${0.15 * (index + 1)}s`, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1.2rem', color: 'var(--text-main)', letterSpacing: '-0.02em', lineHeight: '1.3' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', minHeight: '100px', fontSize: '1.05rem', lineHeight: '1.6' }}>
                {project.description}
              </p>
              
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: '700', 
                    padding: '0.5rem 1rem', 
                    background: 'var(--accent-gold-muted)', 
                    border: '1px solid rgba(197, 160, 47, 0.2)', 
                    borderRadius: '4px', 
                    color: 'var(--accent-gold)',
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
