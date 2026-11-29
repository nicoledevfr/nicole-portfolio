import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import  "./Styles/reset.css"
import "./Styles/root.css"
import App from "./App.jsx";
import i18n from "./i18nify.js";

document.querySelector(".linha-1").textContent = `> ${i18n.t("carregamento.portfolio")}`;
document.querySelector(".linha-2").textContent = `> ${i18n.t("carregamento.pronto")}`;
document.querySelector(".linha-3").textContent = `> ${i18n.t("carregamento.boasVindas")}`;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
