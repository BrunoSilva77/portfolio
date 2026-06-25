import { Link } from 'react-router-dom';
import '../styles/components.css';

export default function Home() {
  return (
    <section className="hero">
        <div className="hero-content glass-panel fade-in">
            <span className="badge">Desenvolvedor de Software</span>
            <h1 className="title">Olá, eu sou <span className="highlight">Bruno Silva</span></h1>
            <p className="subtitle">Criando soluções digitais com código limpo, lógica afiada e paixão pela tecnologia.</p>
            <div className="cta-buttons">
                <Link to="/projetos" className="btn btn-primary">Ver Projetos</Link>
                <a href="https://github.com/BrunoSilva77" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub
                </a>
                <a href="https://www.linkedin.com/in/bruno-h-silva2025/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    LinkedIn
                </a>
            </div>
        </div>
        <div className="hero-image glass-panel fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="code-snippet">
                <pre><code><span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
  <span className="property">name</span>: <span className="string">"Bruno Silva"</span>,
  <span className="property">skills</span>: [<span className="string">"TypeScript"</span>, <span className="string">"React"</span>, <span className="string">"Lógica"</span>],
  <span className="property">passion</span>: <span className="string">"Construir soluções"</span>
{'}'};

<span className="function">developer</span>.<span className="method">code</span>();</code></pre>
            </div>
        </div>
    </section>
  );
}
