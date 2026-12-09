import { Link } from "react-router-dom";
import useTheme from "../store/useTheme"
import useCounter from "../store/useCounter";

const Layout = ({children}) => {
    const { changeTheme } = useTheme();
    const { addCounter, minusCounter } = useCounter();

    return (
        <>
            <header className="bg-red-500 text-center">
                <div className="flex flex-col">
                    <button type="button" onClick={changeTheme}>Change Theme</button>
                    <button type="button" onClick={addCounter}>Add Counter</button>
                    <button type="button" onClick={minusCounter}>Minus Counter</button>
                </div>
                <nav className="flex flex-col gap-1">
                    <Link to={"/"}>Home</Link>
                    <Link to={"/about"}>About</Link>
                    <Link to={"/api"}>Api</Link>
                </nav>
            </header>
            {children}
            <footer>
                Footer
            </footer>
        </>
    )
}

export default Layout