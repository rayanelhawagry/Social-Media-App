import axios from "axios";
import { useEffect, useState } from "react";

export default function useGet(apiURL) {
    const [products, setProducts] = useState([])

    async function getData(apiURL) {
        try {
            const { data } = await axios.get(apiURL)
            setProducts(data.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getData(apiURL)
    }, [])

    return products
}
