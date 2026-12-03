import { FaInstagram, FaGithub } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="pie-pagina">
      <div className="footer-contenido">
        <div>
          <p className="footer-marca">
            Tienda Gamer<span>.</span>
          </p>

          <p className="footer-detalle">
            © {new Date().getFullYear()} Eric Capalbo
            · Proyecto final de React JS
          </p>
        </div>

        <nav
          className="footer-redes"
          aria-label="Redes sociales"
        >
          <a
            href="https://www.instagram.com/ericcapalbo/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={22} aria-hidden="true" />
            <span>Instagram</span>
          </a>

          <a
            href="https://github.com/ERICSCAPALBO"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={22} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}