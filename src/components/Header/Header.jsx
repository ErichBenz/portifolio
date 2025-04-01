import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Header.css"

export default function Header() {
  const { t } = useTranslation();
  const [menuActive, setMenuActive] = useState(false);

  return (
    <header className="header">
      <a href="#home" className="logo">
        Erich Benz
      </a>

      <i
        className={`bi bi-list ${menuActive ? "bx-x" : ""}`}
        id="menu-icon"
        onClick={() => setMenuActive(!menuActive)}
      ></i>
      <nav className={`navbar ${menuActive ? "active" : ""}`}>
        <a href="#home">{t("Início")}</a>
        <a href="#about">{t("Sobre")}</a>
        <a href="#services">{t("Serviços")}</a>
        <a href="#footer">{t("Contato")}</a>
      </nav>
    </header>
  );
}
