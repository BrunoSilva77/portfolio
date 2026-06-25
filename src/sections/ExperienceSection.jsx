export default function ExperienceSection() {
  return (
    <section id="experiencia">
      <div className="container">
        <div className="reveal">
          <span className="section-label">Experiência</span>
          <h2 className="section-heading">Minha trajetória</h2>
          <p className="section-subtitle">
            O caminho que percorri até aqui, construindo habilidades técnicas e experiências reais.
          </p>
        </div>

        <div className="timeline reveal">
          <div className="timeline-item">
            <div className="timeline-date">2024 — Presente</div>
            <div className="timeline-role">Desenvolvedor de Software</div>
            <div className="timeline-company">Projetos Independentes</div>
            <p className="timeline-desc">
              Desenvolvimento de sistemas com TypeScript e React. Foco em criar 
              aplicações com arquitetura limpa, boas práticas e código escalável.
            </p>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">2023 — 2024</div>
            <div className="timeline-role">Estudos em Lógica & Algoritmos</div>
            <div className="timeline-company">Formação Autodidata</div>
            <p className="timeline-desc">
              Aprofundamento em lógica de programação com VisualG, construção de 
              algoritmos estruturados e fundamentos de ciência da computação.
            </p>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">2022 — 2023</div>
            <div className="timeline-role">Início na Programação</div>
            <div className="timeline-company">Primeiros Passos</div>
            <p className="timeline-desc">
              Início da jornada no desenvolvimento de software. Aprendizado de 
              HTML, CSS e JavaScript para construção de interfaces web.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
