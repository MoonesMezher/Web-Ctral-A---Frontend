import useCounter from "../store/useCounter";
import useTheme from "../store/useTheme";

const About = () => {
    const { theme } = useTheme();
    const { counter } = useCounter();

    return (
        <div className="text-center">About {theme} - {counter}</div>
    )
}

export default About