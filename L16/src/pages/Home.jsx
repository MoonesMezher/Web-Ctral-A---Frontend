import useCounter from "../store/useCounter";
import useTheme from "../store/useTheme"

const Home = () => {
    const { theme } = useTheme();
    const { counter, reset } = useCounter();

    return (
        <div className="text-center">
            <button type="button" onClick={reset}>Reset</button>
            <p>
                Home {theme} - {counter}
            </p>
        </div>
    )
}

export default Home