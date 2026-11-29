import "./Projects.css";
import { GoChevronLeft } from "react-icons/go";
import { GoChevronRight } from "react-icons/go";
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import axios from "axios";
import { useEffect, useState } from "react";
import { useTraducao } from "../../i18nify";

const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:8888";

export default function Projects() {
  const { traduzir } = useTraducao();
  const [projetos, setProjetos] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const [index, setIndex] = useState(0); // <- novo
  const [fimDaLista, setFimDaLista] = useState(false);

  useEffect(() => {
    async function listarProjetos() {
      try {
        const response = await axios.get(`${apiBaseUrl}/api/projetos`);
        setProjetos(response.data.projetos);
      } catch (error) {
        console.error("Erro ao obter projetos:", error);
      }
    }
    listarProjetos();
  }, []);

  const projetosFiltrados =
    categoriaSelecionada === null
      ? projetos
      : projetos.filter(
          (projeto) => projeto.categoria === categoriaSelecionada,
        );

  const selecionarCategoria = (categoria) => {
    if (categoria === categoriaSelecionada) return;

    setCategoriaSelecionada(categoria);
    setIndex(0);
    setFimDaLista(false);
  };

  const navegar = (direcao) => {
    if (projetosFiltrados.length === 0) return;

    if (projetosFiltrados.length === 1) {
      setFimDaLista((atual) => !atual);
      return;
    }

    if (fimDaLista) {
      setFimDaLista(false);
      setIndex(direcao > 0 ? 0 : projetosFiltrados.length - 1);
      return;
    }

    setFimDaLista(false);
    setIndex((i) => (i + direcao + projetosFiltrados.length) % projetosFiltrados.length);
  };

  const next = () => navegar(1);

  const prev = () => {
    navegar(-1);
  };

  const projetoAtual = projetosFiltrados[index];

  return (
    <section className="projetos-secao" id="projetos">
      <div className="titulo-projetos">
        <h1>{traduzir("projetos.titulo")}</h1>
      </div>

      <div className="filtros-projetos">
        <button
          className={`botao-filtro${categoriaSelecionada === null ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === null}
          onClick={() => selecionarCategoria(null)}
        >
          {traduzir("projetos.todos")}
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "Frontend" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "Frontend"}
          onClick={() => selecionarCategoria("Frontend")}
        >
          {traduzir("projetos.frontend")}
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "Back-end" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "Back-end"}
          onClick={() => selecionarCategoria("Back-end")}
        >
          {traduzir("projetos.backend")}
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "FullStack" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "FullStack"}
          onClick={() => selecionarCategoria("FullStack")}
        >
          {traduzir("projetos.fullstack")}
        </button>
      </div>

      {/* GALERIA */}
      <div className="galeria-projetos">
        <div className="navegacao-galeria">
          <button
            onClick={prev}
            className="botao-filtro seta-galeria seta-anterior"
            aria-label={traduzir("projetos.anterior")}
          >
            <GoChevronLeft />
          </button>

          {!projetoAtual || fimDaLista ? (
            <div className="projeto-card" id="projeto-card-indisponivel">
              {!projetoAtual
                ? traduzir("projetos.vazio")
                : traduzir("projetos.fimCategoria")}
            </div>
          ) : (
            <div className="projeto-card" key={projetoAtual.id}>
              <img
                src={projetoAtual.imagem}
                alt={traduzir("projetos.textoAlternativoImagem", { nome: projetoAtual.nome })}
                className="projeto-imagem"
              />
              <h2> {projetoAtual.nome} </h2>
              <p> {projetoAtual.descricao} </p>
              <div className="tecnologias-projeto">
                <p>{projetoAtual.tecnologias}</p>
              </div>
              <a href={projetoAtual.url_do_projeto} target="_blank" rel="noreferrer">
                {traduzir("projetos.verProjeto")} <LiaExternalLinkAltSolid />
              </a>
            </div>
          )}

          <button
            onClick={next}
            className="botao-filtro seta-galeria seta-proxima"
            aria-label={traduzir("projetos.proximo")}
          >
            <GoChevronRight />
          </button>
        </div>

        {projetosFiltrados.length > 0 && (
          <div className="indicadores-projetos">
            {projetosFiltrados.length === 1 ? (
              <>
                <button
                  onClick={() => setFimDaLista(false)}
                  className={`botao-filtro${!fimDaLista ? " selecionado" : ""}`}
                  aria-label={traduzir("projetos.irParaProjeto", { numero: 1 })}
                />
                <button
                  onClick={() => setFimDaLista(true)}
                  className={`botao-filtro${fimDaLista ? " selecionado" : ""}`}
                  aria-label={traduzir("projetos.irParaFim")}
                />
              </>
            ) : (
              projetosFiltrados.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setFimDaLista(false);
                    setIndex(i);
                  }}
                  className={`botao-filtro${i === index && !fimDaLista ? " selecionado" : ""}`}
                  aria-label={traduzir("projetos.irParaProjeto", { numero: i + 1 })}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
