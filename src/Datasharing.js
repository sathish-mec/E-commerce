import React from 'react'
import { useState , useEffect } from 'react'
import axios from 'axios'
import Paper from '@mui/material/Paper';


const Datasharing = () => {
    //const [name , setName] = useState ( sessionStorage.getItem ("name") || " " )

    const [storage , setStorage] = useState (
        {
            id : sessionStorage.getItem ("id") || "" ,
            name : sessionStorage.getItem ("name") || "" ,
            price : sessionStorage.getItem ("price") || "" ,
            description : sessionStorage.getItem ("description") || "" ,
        }
    )
    const handleChange=(e)=>{
    //     setName(e.target.value)
    //     sessionStorage.setItem("name" , e.target.value)
    setStorage( {...storage ,  [e.target.name] : e.target.value})
    sessionStorage.setItem(e.target.name , e.target.value)
     }

      const postData = () =>{
        axios.post( ' http://localhost:5000/addproduct ', storage)
     }

     const editData = () =>{
        axios.put(`http://localhost:5000/addproduct/ ${storage.id} `, storage)
     }

     const deleteData = () =>{
        axios.delete(`http://localhost:5000/addproduct/ ${storage.id} `, storage)
     }

     useEffect (()=>{
        axios.get('http://localhost:5000/addproduct')
        .then(res=>console.log(res.data))
     })

  
  return (
    <div>
          <Paper elevation = {24} style={{width : "40%" , height : "100%" , marginLeft : "25%" , marginTop : "10%", marginBottom : "10%" , padding : "10px" , borderRadius : "10px" , backgroundColor : "grey"}} >

            <h1>Admin Page</h1>

            <p>Product Id</p>
            <input name = "id" onChange={handleChange} placeholder='ID' value = {storage.id} style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}} /> <br/>

            <p>Product Name</p>
            <input name = "name" onChange={handleChange} placeholder='NAME' value = {storage.name} style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}} /> <br/>

            <p>Product Price</p>
            <input name = "price" onChange={handleChange} placeholder='PRICE' value = {storage.price} style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}} /> <br/>

            <p>Product Description</p>
            <input name = "description" onChange={handleChange} placeholder='DESCRIPTION' value = {storage.description} style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}} /> <br/>

            <button onClick={postData} style = {{borderRadius: '10px', padding: '10px 20px', cursor: 'pointer' , marginLeft: '20%' , marginTop : '10%'}} >POST</button>
            <button onClick={editData} style = {{borderRadius: '10px', padding: '10px 20px', cursor: 'pointer' , marginLeft : '10%' }} >EDIT</button>
            <button onClick={deleteData} style = {{borderRadius: '10px', padding: '10px 20px', cursor: 'pointer' , marginLeft : '10%'}} >DELETE</button>
            
        </Paper>
    </div>
  )
}

export default Datasharing