import { useState } from "react";
import { useTranslation } from "react-i18next";
import FtErich from "../../assets/img-perfil-erich.png";
import "./About.css"

export default function About() {
  const { t } = useTranslation();
  const [textVisible, setTextVisible] = useState(false);

  return (
    <section className="about" id="about">
         <div className="about-content">
           <h2 className="heading">
             {t("Sobre")} <span>{t("Mim")}</span>
           </h2>
           <h3>
             <span>{t("Desenvolvedor Front-end")}</span>
           </h3>
           <p>
             {t(
               "Sou Erich Benz, Desenvolvedor Front-end, focado em criar sites e aplicativos rápidos, responsivos e de fácil navegação. Utilizo HTML, CSS, JavaScript e React para transformar ideias em experiências digitais intuitivas. Buscando sempre aprender e aprimorar minhas habilidades para entregar aplicações rápidas e eficientes."
             )}
             {textVisible && (
               <span className="txt-complementar">
                 {" "}
                 {t(
                   "Cada projeto é uma oportunidade de aprender, inovar e buscar soluções criativas para os desafios que surgem no caminho. Além de escrever código eficiente e limpo, me preocupo com o desempenho, acessibilidade e responsividade, para que o site ou aplicação seja uma experiência consistente em todos os dispositivos."
                 )}
               </span>
             )}
           </p>
           <button
             className="btn-text"
             onClick={() => setTextVisible(!textVisible)}
           >
             {textVisible ? t("button.Ler Menos") : t("button.Ler Mais")}
           </button>
         </div>
         <div className="about-img">
           <img src={FtErich} alt="Perfil" />
         </div>
       </section>
  );
}
