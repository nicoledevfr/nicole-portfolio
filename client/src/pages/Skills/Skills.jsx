import "./Skills.css";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { TbBrandVite } from "react-icons/tb";
import { SiReactrouter } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { DiPostgresql } from "react-icons/di";
import { TbSql } from "react-icons/tb";
import { FaGear } from "react-icons/fa6";
import tintaimg from "../../assets/tinta.png";
import { useTraducao } from "../../i18nify";

export default function Skills() {
  const { traduzir } = useTraducao();

  return (
    <section className="secao_skills" id= "habilidades">
      <div className="container-skills">
        <h1 className="titulo-skills">{traduzir("habilidades.titulo")}</h1>
        <div className="cards_skills">
          <div className="card-esquerda">
            <div className="tinta">
              <img src={tintaimg} alt={traduzir("habilidades.textoAlternativoTinta")} className="img-tinta"/>
            </div>
            <h1 className="titulocard">
              {traduzir("habilidades.frontend")}
            </h1>
            <p className="descricao-card">
              {traduzir("habilidades.descricaoFrontend")}
            </p>
            <div className="lista-card">
              <ul className="nome-tecnologia">
                <li>
                  HTML & CSS <FaHtml5  className="tec-html"/> <FaCss3Alt  className="tec-css"/>
                </li>
                <li>
                  React <FaReact className="tec-react" />
                </li>
                <li>
                  Vite <TbBrandVite className="tec-vite"/>
                </li>
                <li>
                  React Router <SiReactrouter className="tec-react-router"/>
                </li>
                <li>
                  Fetch API <TbApi className="tec-api"/>
                </li>
              </ul>
             
            </div>
          </div>

          <div className="card-direita">
           <div className="engrenagem">
                <FaGear />
           </div>
            <h1 className="titulocard">
              {traduzir("habilidades.backend")}
            </h1>
            <p className="descricao-card">
              {traduzir("habilidades.descricaoBackend")}
            </p>
            <div className="lista-card">
              <ul className="nome-tecnologia">
                <li>
                  Node.js <FaNodeJs className="tec-node"/>
                </li>
                <li>
                  Express.js <SiExpress className="tec-express" />
                </li>
                <li>
                  PostgreSQL <DiPostgresql className="tec-postgre"/>
                 
                </li>
                <li>
                  SQL <TbSql className="tec-sql"/>
                </li>
                <li>
                  REST API <TbApi className="tec-api"/>
                </li>
              </ul>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
