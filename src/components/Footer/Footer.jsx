import { useTranslation } from "react-i18next";
import "./Footer.css"

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="footer" className="footer">
      <div className="social">
        <a href="https://www.instagram.com/erich.sxr/" aria-label="Instagram">
          <i className="bi bi-instagram"></i>
        </a>
        <a href="https://wa.me/5531981163876" aria-label="Whatsapp">
          <i className="bi bi-whatsapp"></i>{" "}
        </a>
        <a
          href="https://www.linkedin.com/in/erich-benz-094425352/"
          aria-label="LinkedIn"
        >
          <i className="bi bi-linkedin"></i>
        </a>
      </div>
      <p className="copyright">
        &copy;Erich Benz - {t("Todos os direitos Reservados")}
      </p>
    </footer>
  );
}
