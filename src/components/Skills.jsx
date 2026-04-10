const skillsData = [
  { category: 'Frontend & Mobile', items: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'Flutter', 'HTML/CSS'] },
  { category: 'Backend & Bases de Datos', items: ['Node.js', 'Python', 'REST APIs', 'SQL / NoSQL', 'Serverless'] },
  { category: 'Automatización & Herramientas', items: ['n8n', 'Agentes de IA', 'Git', 'GitHub', 'Workflows'] }
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.2rem)', marginBottom: '1.2rem' }}>
            Habilidades técnicas
          </h2>
          <div style={{ width: '40px', height: '1px', background: 'var(--border-color)' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '2rem' }}>
          {skillsData.map((skillGroup, index) => (
            <div key={skillGroup.category} className="glass-panel animate-fade-in" style={{ animationDelay: `${0.1 * index}s`, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {skillGroup.items.map(item => (
                  <div key={item} style={{ 
                    background: 'transparent', 
                    padding: '0.5rem 0.9rem', 
                    borderRadius: '4px', 
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    cursor: 'default',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-muted)'
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.borderColor = '#ffffff';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.color = 'var(--text-muted)';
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
