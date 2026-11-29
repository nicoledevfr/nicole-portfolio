import "./Menu.css";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useTraducao } from "../../i18nify";

export default function Menu() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { traduzir, i18n } = useTraducao();

    return (
      <header className="header_menu">
      <div className="container-menu">
        <div className="titulo-meu-nome">
          <a href="#home">NICOLE </a>
        </div>
        <button
          className="botao-menu-mobile"
          type="button"
          aria-label={menuAberto ? traduzir("menu.fechar") : traduzir("menu.abrir")}
          aria-expanded={menuAberto}
          aria-controls="links-principais"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <div className={`container-links${menuAberto ? " menu-aberto" : ""}`}>
          <nav id="links-principais" aria-label={traduzir("menu.navegacao")}>
            <a href="#projetos" onClick={() => setMenuAberto(false)}>{traduzir("menu.projetos")}</a>
            <a href="#sobre" onClick={() => setMenuAberto(false)}>{traduzir("menu.sobre")}</a>
            <a href="#habilidades" onClick={() => setMenuAberto(false)}>{traduzir("menu.habilidades")}</a>
            <a href="#contato" onClick={() => setMenuAberto(false)}>{traduzir("menu.contato")}</a>
            <div className="seletor-idioma" aria-label={traduzir("menu.idioma")}>
              <button
                type="button"
                className={i18n.language === "pt" ? "idioma-ativo" : ""}
                aria-pressed={i18n.language === "pt"}
                aria-label={traduzir("menu.mudarIdioma")}
                onClick={() => i18n.changeLanguage(i18n.language === "pt" ? "en" : "pt")}
              >
                {i18n.language === "pt" ? "PT" : "EN"}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
    )
 
}