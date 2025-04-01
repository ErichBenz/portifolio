import { useEffect } from "react";
import Typed from "typed.js";
import { useTranslation } from "react-i18next";
import FtErich from "../../assets/img-perfil-erich.png";
import "./Home.css"

export default function Home() {
  const { t } = useTranslation();

  useEffect(() => {
         const typed = new Typed(".multiple-text", {
           strings: [
             t("typed.Desenvolvedor Full-Stack"),
             t("typed.Desenvolvedor Mobile"),
             t("typed.Desenvolvedor Web"),
           ],
           typeSpeed: 80,
           backSpeed: 80,
           backDelay: 1200,
           loop: true,
         });
         return () => typed.destroy();
       }, [t]);

  return (
    <section className="home" id="home">
      <div className="home-img">
        <img src={FtErich} alt="Perfil" />
      </div>
      <div className="home-content">
        <h3>{t("Olá, sou")}</h3>
        <h1>Erich Benz</h1>
        <h3>
          {t("e sou")} <span className="multiple-text"></span>
        </h3>
        <p>
          {t(
            "Olá, sou Erich Benz, um Desenvolvedor Web disposto a criar experiências digitais incríveis. Com uma base sólida em HTML, CSS, JavaScript e React, e em busca de um aprendizado mais profundo em Node.js. Busco desafios que me permitam combinar design, usabilidade e performance."
          )}
        </p>
        <div className="social-media">
          <a href="https://www.instagram.com/erich.sxr/" aria-label="Instagram">
            <i className="bi bi-instagram"></i>
          </a>
          <a href="https://wa.me/5531981163876" aria-label="Whatsapp">
            <i className="bi bi-whatsapp"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/erich-benz-094425352/"
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin"></i>{" "}
          </a>
        </div>{" "}
        <a href="doc/Curriculo-Erich.docx" download className="btn">
          {t("Baixar Cv")}
        </a>
      </div>
    </section>
  );
}
