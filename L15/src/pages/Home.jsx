import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import { LanguageContext } from "../context/LanguageContext";

const Home = () => {
    const { theme } = useContext(ThemeContext);
    const { lang } = useContext(LanguageContext);

    return (
        <div /* className={`${theme === "light"? "light": "dark"}`} */>
            {lang === "AR"? "الصفحة الرئيسية":"Home Page"}
        </div>
    )
}

export default Home