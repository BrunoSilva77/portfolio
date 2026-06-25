export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-text">
            <span className="hero-greeting">// Olá, mundo! Eu sou</span>
            <h1 className="hero-name">
              Bruno <span className="gradient">Silva</span>
            </h1>
            <p className="hero-role">
              Desenvolvedor de software focado em criar soluções digitais com 
              código limpo, lógica afiada e paixão pela tecnologia.
            </p>
            <div className="hero-actions">
              <a href="#projetos" className="btn btn-primary">Ver Projetos</a>
              <a href="#contato" className="btn btn-outline">Entrar em Contato</a>
            </div>
            <div className="hero-meta">
              <span className="status-available">
                <span className="status-dot"></span>
                Disponível para projetos
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="terminal-card">
              <div className="terminal-header">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
                <span className="terminal-title">bruno.config.ts</span>
              </div>
              <div className="terminal-body">
                <span className="comment">{'// Quem sou eu?'}</span><br/>
                <span className="key">const</span> <span className="str">dev</span> <span className="punct">=</span> {'{'}<br/>
                &nbsp;&nbsp;<span className="key">nome</span><span className="punct">:</span> <span className="str">"Bruno Silva"</span><span className="punct">,</span><br/>
                &nbsp;&nbsp;<span className="key">stack</span><span className="punct">:</span> <span className="punct">[</span><span className="str">"TypeScript"</span><span className="punct">,</span> <span className="str">"React"</span><span className="punct">],</span><br/>
                &nbsp;&nbsp;<span className="key">foco</span><span className="punct">:</span> <span className="str">"Soluções reais"</span><span className="punct">,</span><br/>
                &nbsp;&nbsp;<span className="key">aberto</span><span className="punct">:</span> <span className="bool">true</span><br/>
                {'}'}<span className="punct">;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
