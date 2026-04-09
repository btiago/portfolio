import { MessageCircle } from 'lucide-react';

const GithubIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3.18-.35 6.5-1.6 6.5-7.16a5.5 5.5 0 0 0-1.5-3.8c.15-.38.6-1.8-.15-3.8s-1.2-.38-3.8 1.5a11.5 11.5 0 0 0-7 0c-2.6-1.88-3.65-1.5-3.65-1.5-.75 2-.3 3.42-.15 3.8A5.5 5.5 0 0 0 2 8.6c0 5.56 3.32 6.81 6.5 7.16A4.8 4.8 0 0 0 7 19v3"></path>
    <path d="M9 20c-4.5 1.5-5.5-2.5-7-3"></path>
  </svg>
);

export default function Contact() {
  return (
    <section className="section" id="contact" style={{ borderBottom: 'none', paddingBottom: '12rem' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.04em' }}>
            Ponete en <span className="gradient-text">Contacto</span>
          </h2>
          <div style={{ width: '80px', height: '5px', background: 'var(--accent-secondary)', borderRadius: '10px', margin: '0 auto' }}></div>
        </div>

        <div className="glass-panel animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.7' }}>
            Estoy siempre abierto a charlar sobre nuevos proyectos, oportunidades o simplemente intercambiar ideas. ¡No dudes en escribirme!
          </p>

          <a href="https://wa.me/5493413982026" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', borderRadius: '14px' }}>
            <MessageCircle size={22} style={{ marginRight: '10px' }} /> Contactame por WhatsApp
          </a>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
            <a href="https://github.com/btiago" target="_blank" rel="noreferrer" 
               style={{ 
                 color: 'var(--text-muted)', 
                 transition: 'all 0.4s ease',
                 background: 'rgba(255, 255, 255, 0.05)',
                 padding: '1rem',
                 borderRadius: '50%',
                 border: '1px solid transparent'
               }}
               onMouseOver={e => {
                  e.currentTarget.style.color = 'var(--accent-blue)';
                  e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
               }}
               onMouseOut={e => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
               }}>
              <GithubIcon size={28} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
