import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    tags: ['TypeScript', 'Fullstack'],
    title: 'Alpha Veículos',
    description: 'Sistema robusto para gerenciamento de veículos. Utiliza TypeScript para garantir segurança de tipos e uma arquitetura limpa e escalável.',
    links: [
      { label: 'GitHub', url: 'https://github.com/BrunoSilva77/alpha-veiculos' }
    ]
  },
  {
    tags: ['Algoritmos', 'Lógica'],
    title: 'Coleção Lógica — VisualG',
    description: 'Série de algoritmos para praticar raciocínio lógico estruturado, incluindo sistemas de cadastro, cálculos de média e área.',
    links: [
      { label: 'GitHub', url: 'https://github.com/BrunoSilva77/calculadora_visualG' }
    ]
  },
  {
    tags: ['React', 'Vite', 'CSS'],
    title: 'Meu Portfólio',
    description: 'Este site que você está vendo agora. Projetado com arquitetura moderna usando React, Vite e design system próprio.',
    links: [
      { label: 'GitHub', url: 'https://github.com/BrunoSilva77' }
    ]
  },
];

export default function ProjectsSection() {
  return (
    <section id="projetos">
      <div className="container">
        <div className="reveal">
          <span className="section-label">Projetos</span>
          <h2 className="section-heading">O que eu construí</h2>
          <p className="section-subtitle">
            Uma seleção dos projetos em que trabalhei, focando em código limpo e soluções práticas.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project, i) => (
            <div className="reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
