import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "tr" | "en";

type Ctx = { lang: Lang; toggle: () => void };

const LangContext = createContext<Ctx>({ lang: "tr", toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("tr");
  const toggle = () => setLang((l) => (l === "tr" ? "en" : "tr"));
  return (
    <LangContext.Provider value={{ lang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
