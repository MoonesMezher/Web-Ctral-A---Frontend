import axios from "axios";
import { useEffect, useState } from "react"

const Api = () => {
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [skip, setSkip] = useState(0);

    useEffect(() => {
        setLoading(true);
        axios.get(`https://dummyjson.com/products/?limit=10&skip=${skip}`)
            .then(res => {
                setTotal(res.data.total)
                setData(res.data.products);
            })
            .catch(err => {})
            .finally(() => {
                setLoading(false);
            })
    }, [skip]);

    return (
        <div className="grid grid-cols-3 gap-5 container mx-auto">
            <button type="button" onClick={() => setSkip(skip + 10)}>Next</button>
            {loading && <div className="border-red-500 w-[50px] h-[50px] rounded-full border-[5px] animate-spin border-r-transparent">
                
            </div>}
            {!loading && <div>{total}</div>}
            {!loading && data?.map((e) => <div key={e.id} className="border rounded-[5px] p-5 text-center">
                <h2 className="font-bold">{e.title}</h2>
                <p>{e.description}</p>
                <h3 className="font-bold">{e.price}</h3>
                <div class="w-[100px] mx-auto">
                    <img src={e.thumbnail} alt={e.title}/>
                </div>
            </div>)}
        </div>
    )
}

export default Api