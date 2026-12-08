import React from 'react'
import { useState,useEffect } from 'react'

const Products = () => {
    const [products,setproducts]=useState([]);
    const loadProducts = async ()=>{
        try {
            const res = await fetch("https://dummyjson.com/products");
            const data = await res.json();
            setproducts(data);
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    }
        useEffect(() => {
        loadProducts();
    }, []);
    
  return (
    <div>
      <h2>Total Products: {products.length}</h2>
    </div>
  )
}

export default Products
