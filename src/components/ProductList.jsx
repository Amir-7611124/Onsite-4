import { useContext, useEffect, useState } from 'react'
import ProductCard from "./ProductCard"
import { ProductContext } from './ProductContext'
import { BeatLoader } from 'react-spinners'

export default function ProductList() {
  const { products, categories } = useContext(ProductContext)
  const [filterProducts , setFilterProducts] = useState([])

  useEffect(() => {
    setFilterProducts(products)
  }, [products])

  if (products.length === 0) {
    return (
      <div className='clipLoaderDiv'>
        <BeatLoader color="#0d6efd" size={15} />
      </div>
    )
  }

  return (
    <div className="container">
      <div className='row'>
        <h1 className='my-4 text-center text-primary' style={{ fontFamily: "fantasy" }}>All Products</h1>
        <div className='w-100 d-flex justify-content-center gap-3 mb-4'>
        <button className='btn btn-outline-primary' onClick={() => {
            setFilterProducts(products)
          }} style={{ width: "160px" }}>All</button>
        {categories.map(category => (
          <button className='btn btn-outline-primary' onClick={() => {
            setFilterProducts(products.filter((p) => p.category == category))
          }} style={{ width: "160px" }}>{category}</button>
        ))}
        </div>
          {filterProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </div>
  )
}