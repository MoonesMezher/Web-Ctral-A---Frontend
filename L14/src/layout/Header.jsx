import { useState } from "react"
import { Link } from "react-router-dom"

const Header = () => {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );

    const changeTheme = () => {
        setTheme(theme === "light"? "dark": "light");
        localStorage.setItem("theme", theme === "light"? "dark": "light");
    };
    
    return (
        <div>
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