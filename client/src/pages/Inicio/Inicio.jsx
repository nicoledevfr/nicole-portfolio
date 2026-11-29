import "./Inicio.css";
import minhafoto from "../../assets/minha_foto.png";
import { useTraducao } from "../../i18nify";

export default function Home() {
  const { traduzir } = useTraducao();

  return (
    <section className="container_home" id="home">
      <div className="container-esquerda-home">
        <h1 className="titulo-nome-home">Nicole</h1>
        <h2 className="titulo-sobrenome-home">Cassiano</h2>
        
        <div className="frase-e-botao-home">
          <p className="frase-home">{traduzir("inicio.atuacao")}</p>
          <a href="#projetos" className="link-botao-projetos">
            <button className="botao-projetos">{traduzir("inicio.projetos")}</button>
          </a>
        </div>
      </div>

      <div className="container-direita-home">
        <div className="container-foto">
          <img src={minhafoto} alt={traduzir("inicio.textoAlternativoFoto")} className="minha-foto" />
        </div>
      </div>
    </section>
  );
}
