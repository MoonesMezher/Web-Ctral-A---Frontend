import { createContext, useState } from "react";

const LanguageContext = createContext();

const LanguageContextProvider = ({ children }) => {
    const [lang, setLang] = useState(
        localStorage.getItem("language") || "EN"
    );

    const changeLanguage = () => {
        setLang(lang == "EN"? "AR": "EN")
        localStorage.setItem("language", lang == "EN"? "AR": "EN")
    }

    const isAR = () => lang === "AR";
    const isEN = () => lang === "EN";

    return <LanguageContext.Provider value={{ lang, changeLanguage }}>
        { children }
    </LanguageContext.Provider>;
}

export { LanguageContext, LanguageContextProvider }