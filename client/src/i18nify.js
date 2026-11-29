import { useSyncExternalStore } from "react";
import i18n from "i18next";
import traducaoEn from "../locales/en.json";
import traducaoPt from "../locales/pt.json";

const idiomaSalvo =
  typeof window !== "undefined"
    ? window.localStorage.getItem("idioma-portfolio")
    : null;

i18n.init({
  resources: {
    en: { translation: traducaoEn },
    pt: { translation: traducaoPt },
  },
  lng: idiomaSalvo === "en" ? "en" : "pt",
  fallbackLng: "pt",
  interpolation: {
    escapeValue: false,
  },
});

function atualizarIdiomaDocumento(language) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
  }
  if (typeof window !== "undefined") {
    window.localStorage.setItem("idioma-portfolio", language);
  }
}

atualizarIdiomaDocumento(i18n.resolvedLanguage || i18n.language);
i18n.on("languageChanged", atualizarIdiomaDocumento);

export function useTraducao() {
  useSyncExternalStore(
    (aoAtualizar) => {
      i18n.on("languageChanged", aoAtualizar);
      return () => i18n.off("languageChanged", aoAtualizar);
    },
    () => i18n.resolvedLanguage || i18n.language,
  );

  return {
    traduzir: (chave, opcoes) => i18n.t(chave, opcoes),
    i18n,
  };
}

export default i18n;
