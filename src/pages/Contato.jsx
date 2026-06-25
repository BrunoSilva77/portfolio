import '../styles/components.css';

export default function Contato() {
  return (
    <section className="contact fade-in" style={{minHeight: '70vh', display: 'flex', alignItems: 'center'}}>
        <div className="glass-panel contact-panel" style={{width: '100%'}}>
            <h2 className="section-title" style={{marginBottom: '1rem'}}>Vamos Trabalhar Juntos?</h2>
            <p>Estou sempre aberto a novas oportunidades e desafios interessantes. Entre em contato pelas minhas redes.</p>
            <div className="contact-methods">
                <a href="https://www.linkedin.com/in/bruno-h-silva2025/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Me chame no LinkedIn</a>
                <a href="mailto:contato@exemplo.com" className="btn btn-secondary">Enviar E-mail</a>
            </div>
        </div>
    </section>
  );
}
