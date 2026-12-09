import axios from "axios";
import { useState } from "react"
import useAuth from "../store/auth";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPass] = useState("");
    const [err, setErr] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoaidng] = useState(false);

    const { setTokens } = useAuth();

    const login = () => {
        if(loading) return;

        setSuccess(null);
        setErr(null);
        setLoaidng(true);
        axios.post("https://dummyjson.com/auth/login", {
            username, 
            password, 
            expiresInMins: 30
        })
        .then(res => {
            setTokens(res.data.accessToken, res.data.refreshToken)
            setSuccess("Logged in successfully");
            //to("/pro")
        })
        .catch(err => {
            console.log(err)
            setErr(err)
        })
        .finally(() => {
            setLoaidng(false);
        })
    }

    return (
        <form>
            <input type="text" placeholder="Username" onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPass(e.target.value)} />
            <button type="button" onClick={login}>Login</button>
            <div>
                {!loading && success && <div>
                    {success}
                </div>}
                {!loading && err && <div>
                    {err}
                </div>}
            </div>
        </form>
    )
}

export default Login