import axios from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom"

const Product = () => {
    const { id } = useParams();

    useEffect(() => {
        axios.get(`https://www.api.com/products/${id}`)
    }, [])

    return (
        <div>Product - {id}</div>
    )
}

export default Product