import '../styles/components.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Bruno Silva — Construído com React & Vite</p>
      </div>
    </footer>
  );
}
