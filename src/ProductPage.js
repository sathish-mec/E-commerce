import React from 'react'
import axios from 'axios'
import { useState , useEffect } from 'react'
import Paper from '@mui/material/Paper';

const ProductPage = () => {

    const [userData , setUserData] = useState ([ ])
        
          useEffect(()=>{
                axios.get("http://localhost:5000/addproduct")
                   .then((res)=>{setUserData(res.data)})
            } , [])
            console.log(userData)

  return (
    <div>

        <h1>Product Page</h1>
        
        {userData.map((i)=>{
          return(
            <>
            <p>{i.productName}</p>
            <p>{i.productPrice}</p>
            <p>{i.quantity}</p>
            </>
          )
        })
      }

    </div>
  )
}

export default ProductPage