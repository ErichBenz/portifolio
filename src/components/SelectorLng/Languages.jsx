import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Select from "react-select";
import "./language.css"

import BdBrasil from "../../assets/bandeira-do-brasil.gif";
import BdEspanha from "../../assets/bandeira-espanha.png";
import BdFranca from "../../assets/bandeira-frança.png";
import BdHindi from "../../assets/bandeira-hindi.jpg";
import BdEua from "../../assets/bandeira-eau.jpg";
import BdChina from "../../assets/Bandeira-da-China.png";

const Languages = () => {
  const { i18n } = useTranslation();
  const [selectedLang, setSelectedLang] = useState(i18n.language || "en");

  const languageOptions = [
    { value: "pt", label: <><img src={BdBrasil} alt="Brasil" className="flag" /> BR</> },
    { value: "en", label: <><img src={BdEua} alt="EUA" className="flag" /> US</> },
    { value: "es", label: <><img src={BdEspanha} alt="Espanha" className="flag" /> ES</> },
    { value: "zh", label: <><img src={BdChina} alt="China" className="flag" /> CN</> },
    { value: "hi", label: <><img src={BdHindi} alt="Índia" className="flag" /> IN</> },
    { value: "fr", label: <><img src={BdFranca} alt="França" className="flag" /> FR</> }
  ];

  const handleLanguageChange = (selectedOption) => {
    const lang = selectedOption.value;
    setSelectedLang(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <div className="language-selector">
      <Select
        options={languageOptions}
        onChange={handleLanguageChange}
        value={languageOptions.find((option) => option.value === selectedLang)}
        isSearchable={false}
        menuPlacement="top"
      />
    </div>
  );
};

export default Languages;
