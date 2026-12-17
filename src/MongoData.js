import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function MongoData() {

    const [name,setName] = useState({name:'',email:'',phoneNumber:'',dob:'',precentage:'',cutoff:'',address:''})
    const handleChange = (e) =>{
      setName({...name,[e.target.name]:e.target.value})
    }

    const [login , setLogin] = useState({ username : '' , password : ''})
    const handle = (e)=>{
      setLogin({...login, [e.target.name] : e.target.value})
    }

  

    
       
    const addItem = async() =>{
       const combinedData = [name,login] ;
      console.log("Sending :" , combinedData)

       const res =await axios.post("http://localhost:5000/add", combinedData)
       console.log("Saved:" , res.data)
        
    }

    const [userData , setUserData] = useState ([ ])

    useEffect(()=>{
        axios.get("http://localhost:5000/add")
           .then((res)=>{setUserData(res.data)})
           .catch((err)=>console.log(err.message))
           sessionStorage.setItem ( "name" , "praveen")
    } , [])
    console.log(userData)

    // const checkLogin = ()=>{
    //   if(userData[3].password=="ekrjekrj") {
    //     console.log("Success")
    //   }
    //   else{
    //     console.log("Error pass")
    //   }
    // }


  return (
    <>
          {sessionStorage.name}
          <input onChange={handleChange} name="name" placeholder='ENTER YOUR NAME'/><br/>
          <input onChange={handleChange}name="email"placeholder='ENTER YOUR EMAIL'/><br/>
          <input onChange={handleChange}name="phoneNumber"placeholder='YOUR PHONENUMBER'/><br/>
          <input onChange={handleChange}name="dob"placeholder='ENTER YOUR DOB'/><br/>
          <input onChange={handleChange}name="precentage"placeholder=' +2 PRECENTAGE'/><br/>
          <input onChange={handleChange}name="cutoff"placeholder='+2 CUTOFF'/><br/>
          <input onChange={handleChange}name="address"placeholder='ENTER YOUR ADDRESS'/><br/>


          <input onChange={handle} name="username" placeholder='Enter username'/> <br/>
          <input onChange={handle} name="password" placeholder='Enter Password'/> <br/>
          <button onClick={addItem}>SUBMIT</button> 
    </>
  )
}

export default MongoData