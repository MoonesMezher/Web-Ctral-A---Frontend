import axios from "axios";
import { useEffect, useState } from "react"

const Home = () => {
    // https://dummyjson.com/users
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        setLoading(true);
        setError(false);
        axios.get("https://dummyjson.com/users")
            .then(res => {
                // console.log(res)
                // console.log(res.data.users)
                setData(res.data.users)
            })
            .catch(err => {
                // console.log(err)
                setError(err);
            })
            .finally(() => {
                setLoading(false);
            })
    }, [])
    return (
        <div>
            <div>{!loading && error && <div>{error}</div>}</div>
            <div>
                {!loading && !error && data.map(user => <div key={user.id}>{user.username}</div>)}
            </div>
        </div>
    )
}

export default Home