import { useNavigate } from "react-router-dom"

const Login = ({ setAllowed }) => {
    const to = useNavigate();

    const login = () => {
        // 
        //
        setAllowed(true)
        to("/profile")
    }

    return (
        <div>
            <button onClick={login}>Login</button>
        </div>
    )
}

export default Login