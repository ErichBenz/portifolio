import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Services.css"

export default function Services() {
  const { t } = useTranslation();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".services-box").forEach((box, index) => {
        gsap.fromTo(
          box,
          { x: -800, opacity: 0 }, // Define um ponto inicial mais leve
          {
            x: 0,
            opacity: 1,
            duration: 1.4, 
            ease: "power2.out",
            delay: index * 0.15, 
            scrollTrigger: {
              trigger: box,
              start: "top 75%", 
              end: "top 55%", 
              toggleActions: "play none none reverse",
              scrub: true, 
            },
          }
        );
      });
    });
  
    return () => ctx.revert();
  }, []);

  return (
    <section className="services" id="services">
      <h2 className="heading">
        {t("Meus")} <span>{t("Serviços")}</span>
      </h2>
      <div className="services-container">
        <div className="services-box">
          <span>
            <i className="bi bi-code-slash"></i>
          </span>
          <h3>{t("Desenvolvedor Web")}</h3>
          <p>
            {t(
              "Desde os primeiros passos no desenvolvimento web, descobri o poder de criar algo do zero e dar vida a experiências digitais incríveis. Hoje, utilizo HTML, CSS, JavaScript e React para construir aplicações intuitivas e eficientes. Meu objetivo é sempre entregar produtos que não apenas funcionem bem, mas que também sejam acessíveis e visualmente impactantes."
            )}
          </p>
        </div>
        <div className="services-box">
          <span>
            <i className="bi bi-braces"></i>
          </span>
          <h3>{t("Desenvolvedor Front")}</h3>
          <p>
            {t(
              "Utilizo HTML, CSS, JavaScript e React para construir experiências web dinâmicas, responsivas e acessíveis. Para mim, cada projeto é uma oportunidade de resolver problemas de forma criativa, sempre garantindo a melhor experiência possível para o usuário. Acredito que o design e a funcionalidade devem caminhar juntos."
            )}
          </p>
        </div>
        <div className="services-box">
          <span>
            <i className="bi bi-phone"></i>
          </span>
          <h3>{t("Desenvolvedor Mobile")}</h3>
          <p>
            {t(
              "Sou um Desenvolvedor Mobile focado em criar aplicativos nativos e híbridos que fornecem uma experiência incrível aos usuários. Utilizo React Native, JavaScript, CSS e outras tecnologias modernas para construir aplicativos rápidos, responsivos e otimizados para diferentes dispositivos e plataformas."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
