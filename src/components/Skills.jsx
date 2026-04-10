const skillsData = [
  { category: 'Frontend & Mobile', items: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'Flutter', 'HTML/CSS'] },
  { category: 'Backend & Bases de Datos', items: ['Node.js', 'Python', 'REST APIs', 'SQL / NoSQL', 'Integraciones Serverless'] },
  { category: 'Automatización & Herramientas', items: ['n8n', 'Agentes de IA', 'Git', 'GitHub', 'Workflows de Datos'] }
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: 'clamp(2.8rem, 6vw, 4rem)', marginBottom: '1.5rem' }}>
            Habilidades <span className="gradient-text">Técnicas</span>
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--accent-gold)' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '2rem' }}>
          {skillsData.map((skillGroup, index) => (
            <div key={skillGroup.category} className="glass-panel animate-fade-in" style={{ animationDelay: `${0.1 * index}s`, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-main)', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border-color)' }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {skillGroup.items.map(item => (
                  <div key={item} style={{ 
                    background: 'rgba(255, 255, 255, 0.04)', 
                    padding: '0.6rem 1rem', 
                    borderRadius: '10px', 
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    cursor: 'default',
                    border: '1px solid transparent'
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.background = 'var(--accent-gold-muted)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.borderColor = 'rgba(197, 160, 47, 0.3)';
                    e.currentTarget.style.color = 'var(--accent-gold)';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.color = 'var(--text-main)';
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
