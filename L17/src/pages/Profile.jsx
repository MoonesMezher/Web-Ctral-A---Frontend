import axios from "axios";
import { useEffect, useState } from "react"
import useAuth from "../store/auth";

const Profile = () => {
    const [data, setData] = useState({});

    const { accessToken } = useAuth();

    useEffect(() => {
        axios.get("https://dummyjson.com/auth/me", {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        })
            .then(res => {
                setData(res.data)
            })
            .catch(err => {
                console.log("Err", err)
                // setTokens(null, null)
                // to("/login")
            })
    }, []);

    return (
        <div>
            {data?.username}
            -
            {data?.age}
        </div>
        // data.username
        // if(data.username) 
    )
}

export default Profile