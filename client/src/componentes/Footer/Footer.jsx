import "./Footer.css";
import { useTraducao } from "../../i18nify";

export default function Footer() {
    const { traduzir } = useTraducao();

    return (
        <section className="secao-footer">
            © 2026 Nicole Cassiano - {traduzir("rodape.texto")}
        </section>
    )
}