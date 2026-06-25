export default function AboutSection() {
  return (
    <section id="sobre">
      <div className="container">
        <div className="about-grid reveal">
          <div className="about-text">
            <span className="section-label">Sobre mim</span>
            <h2 className="section-heading">Transformando ideias em código funcional</h2>
            <p>
              Sou um desenvolvedor apaixonado por resolver problemas com tecnologia. 
              Minha jornada começou com algoritmos e lógica de programação, e desde 
              então venho construindo soluções cada vez mais completas e robustas.
            </p>
            <p>
              Tenho experiência com TypeScript, React e outras tecnologias modernas 
              do ecossistema JavaScript. Acredito que bom código é aquele que resolve 
              problemas reais de forma simples e elegante.
            </p>
          </div>

          <div>
            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Projetos</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Tecnologias</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Dedicação</div>
              </div>
            </div>

            <div className="tech-grid" style={{ marginTop: '2rem' }}>
              {[
                { icon: '⚛️', name: 'React' },
                { icon: '🟦', name: 'TypeScript' },
                { icon: '⚡', name: 'Vite' },
                { icon: '🟨', name: 'JavaScript' },
                { icon: '🎨', name: 'CSS3' },
                { icon: '📐', name: 'HTML5' },
                { icon: '🐙', name: 'Git' },
                { icon: '💻', name: 'VS Code' },
              ].map((tech, i) => (
                <div className="tech-item" key={i}>
                  <span className="tech-icon">{tech.icon}</span>
                  <span className="tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
