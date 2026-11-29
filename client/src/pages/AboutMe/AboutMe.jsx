import "./AboutMe.css";
import pc from "../../assets/computador.png";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef } from "react";
import { useTraducao } from "../../i18nify";

export default function AboutMe() {
  const { traduzir } = useTraducao();
  const telaRef = useRef(null);
  const controlesTexto = useAnimationControls();

  useEffect(() => {
    const tela = telaRef.current;
    if (!tela) return undefined;

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          controlesTexto.start("oculto");
          requestAnimationFrame(() => controlesTexto.start("visivel"));
        } else {
          controlesTexto.start("oculto");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(tela);
    return () => observer.disconnect();
  }, [controlesTexto]);
  const linhas = [
    traduzir("sobre.linha1"),
    traduzir("sobre.linha2"),
    traduzir("sobre.linha3"),
    traduzir("sobre.linha4"),
  ];

  return (
    <section className="secao-sobre-mim" id="sobre">
      <div className="container-sobre-mim">
        <div className="container-texto-sobre">
          <p className="texto-quem">{traduzir("sobre.quem")}</p>
          <p className="texto-sou">{traduzir("sobre.sou")}</p>
          <p className="texto-eu">{traduzir("sobre.eu")}</p>
        </div>

        <motion.div
          className="container-card-pc"
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={pc} alt={traduzir("sobre.textoAlternativoComputador")} className="pc-desenho" />

          <motion.div
            ref={telaRef}
            className="conteudo-tela-pc"
            initial="oculto"
            animate={controlesTexto}
            variants={{
              oculto: {},
              visivel: {
                transition: {
                  delayChildren: 0.25,
                  staggerChildren: 0.16,
                },
              },
            }}
          >
            <p className="nome-destaque-pc">&gt; NICOLE CASSIANO</p>

            {/* Resto do texto aparecendo em cascata */}
            {linhas.map((texto, i) => (
              <motion.p
                key={i}
                variants={{
                  oculto: { opacity: 0, x: -6 },
                  visivel: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.3, ease: "easeOut" },
                  },
                }}
              >
                {`> ${texto}`}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
