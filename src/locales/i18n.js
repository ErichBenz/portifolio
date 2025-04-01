import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import pt from "./pt.json"
import en from "./en.json"
import es from "./es.json"
import zh from "./zh.json"
import hi from "./hi.json"
import fr from "./fr.json"

// Inicialização do i18next
i18n.use(initReactI18next).init({

  compatibilityJson: 'v3',

  lng: 'en', 
  resources: {
    en: en,
    pt: pt,
    es: es,
    zh: zh,
    hi: hi,
    fr: fr
  },

react: {
    useSuspense: false,  
},
interpolation: {
    escapeValue: false,
}
})
export default i18n;


