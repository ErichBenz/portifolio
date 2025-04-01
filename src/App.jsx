import Header from "./components/Header/Header.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Services from "./components/Servicess/Services.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Languages from "./components/SelectorLng/Languages.jsx";
import "./index.css";
import "./locales/i18n";

export default function App() {
  return (
    <div>
      <Header />
      <Home />
      <About />
      <Services />
      <Languages />
      <Footer />
    </div>
  );
}