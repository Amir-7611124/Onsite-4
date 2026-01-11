import axios from 'axios'
import React from 'react'
import { useEffect, useState } from 'react'

export const ProductContext = React.createContext()

export default function ProductProvider({children}) {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])

    const getProducts = async () => {
        const response = await axios.get("https://fakestoreapi.com/products")
        setProducts(response.data)
    }

    const getCategories = async ()=>{
        const response = await axios.get("https://fakestoreapi.com/products/categories")
        setCategories(response.data)
    }

    useEffect(
        () => { getProducts(); getCategories()}
        , []
    )
    return (
        <>
            <ProductContext.Provider value={{products , categories}}>
                {children}
            </ProductContext.Provider>
        </>
    )
}
