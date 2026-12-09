import { useContext } from "react"
import { Link } from "react-router-dom"
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";

const Header = () => {
    const { theme, setTheme } = useContext(ThemeContext);

    const { lang, changeLanguage } = useContext(LanguageContext)

    const changeTheme = () => {
        setTheme(theme === "light"? "dark": "light");
        localStorage.setItem("theme", theme === "light"? "dark": "light");
    };
    
    return (
        <div>
            <button type="button" onClick={changeLanguage}>
                {lang === "AR"? "تغيير للانكليزي": "Change to Arabic"}
            </button>
            <div className={`${theme === "light"? "light": "dark"}`}>
                THEME
            </div>
            <button type="button" onClick={changeTheme}>Change Theme</button>
            <nav>
                <Link to={"/"}>Home</Link>
                <Link to={"/about"}>About</Link>
                <Link to={"/login"}>Login</Link>
                <Link to={"/profile"}>Profile</Link>
            </nav>
        </div>
    )
}

export default Header