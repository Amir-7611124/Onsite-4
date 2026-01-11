import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import Swal from 'sweetalert2'

export default function ProductDetails() {
  const [product, setProduct] = useState([])
  const { id } = useParams()
  const getProduct = async () => {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
    setProduct(response.data)
  }

  useEffect(
    () => {
      getProduct()
    }, [id]
  )

  const addToCart = ()=>{
    Swal.fire({
      icon : "success",
      title : "Added To The Cart Successfully",
      color : "white",
      background : "  #123c7e",
      confirmButtonColor : "#0d6efd",
      confirmButtonText : "Done"
    })
  }
  return (
    <>
      <Helmet>
        <title>
          {product.title}
        </title>
      </Helmet>
      <div className="container my-3">
        <div className="card productCardDetails shadow-lg mb-3">
          <div className="row shadow-lg g-0">
            <div className="col-md-4">
              <img src={product.image} alt="" className='w-75 p-3' />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h4>{product.title}</h4>
                <h5>{product.category}</h5>
                <p>{product.description}</p>
                <h2 className='text-primary fw-bold price'>${product.price}</h2>
                <button className='btn-atc' onClick={addToCart}>Add To Cart</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

