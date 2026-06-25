import ProjectCard from '../components/ProjectCard';
import '../styles/components.css';

export default function Projetos() {
  const projects = [
    {
      id: 1,
      tag: 'TypeScript',
      title: 'Alpha Veículos',
      description: 'Um sistema robusto desenvolvido para gerenciamento de veículos. Utiliza TypeScript para garantir segurança de tipos e uma arquitetura limpa.',
      linkText: 'Ver no GitHub',
      linkUrl: 'https://github.com/BrunoSilva77/alpha-veiculos'
    },
    {
      id: 2,
      tag: 'Algoritmos & Lógica',
      title: 'Coleção Lógica VisualG',
      description: 'Uma série de algoritmos para praticar raciocínio lógico estruturado, incluindo sistemas de cadastro, cálculos de média e área.',
      linkText: 'Ver Calculadora',
      linkUrl: 'https://github.com/BrunoSilva77/calculadora_visualG'
    },
    {
      id: 3,
      tag: 'React & Vite',
      title: 'Meu Portfólio',
      description: 'Este site, projetado com uma arquitetura "dev" moderna usando React, React Router e Vanilla CSS (Glassmorphism).',
      linkText: 'Ver no GitHub',
      linkUrl: 'https://github.com/BrunoSilva77'
    }
  ];

  return (
    <section className="projects">
        <h2 className="section-title fade-in">Meus Projetos</h2>
        <div className="projects-grid">
            {projects.map((proj, index) => (
              <div key={proj.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProjectCard 
                    tag={proj.tag}
                    title={proj.title}
                    description={proj.description}
                    linkText={proj.linkText}
                    linkUrl={proj.linkUrl}
                  />
              </div>
            ))}
        </div>
    </section>
  );
}
