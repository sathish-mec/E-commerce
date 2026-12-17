import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import EmailIcon from '@mui/icons-material/Email';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import './Registration.css'

function Registration() {

    const [name,setName] = useState({ name1:'', name2:'', gender:'', email:'' , phoneNumber:'' , dob:'' ,
      precentage:'', cutoff:'' , addressCity:'', addressDistrict:'' , addressState:'', degreeLevel:'', totalmarks:''})

    const handleChange = (e) =>{
      setName({...name,[e.target.name]:e.target.value})
    }

    const addItem = () =>{
    
        axios.post("http://localhost:5000/add",name)
        
    }

     return (
    <>
    <Paper elevation = {24} style={{width : "40%" , height : "100%" , marginLeft : "25%" , marginTop : "10%", marginBottom : "10%" , padding : "10px" , borderRadius : "10px" , backgroundColor : "grey"}} >
        <h1>Student Registration Form</h1>

        <p>Student Name</p>
          <input onChange={handleChange} name="name1" placeholder='First Name' style={{marginRight : "10px" , border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <>  </>
          <input onChange={handleChange} name="name2" placeholder='Last Name' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>

         <p>Date of Birth</p>
          <input onChange={handleChange}name="dob" placeholder='DD/MM/YYYY' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <CalendarMonthIcon/> <br/>

          <p>Gender</p>
          <input onChange={handleChange}name="gender" placeholder='MALE / FEMALE / OTHER' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>

          <p>Address  <LocationPinIcon/></p>
          <input onChange={handleChange}name="addressCity" placeholder='City' style={{marginRight : "10px", border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <>    </>
          <input onChange={handleChange}name="addressDistrict" placeholder='District' style={{marginRight : "10px", border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <>    </>
            <input onChange={handleChange}name="addressState" placeholder='State' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>

            <p>Email <EmailIcon/></p>
          <input onChange={handleChange}name="email"  style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <br/>

            <p>Phone Number <ContactPhoneIcon/> </p>
          <input onChange={handleChange}name="phoneNumber"  style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>

          <p>Degree Level</p>
          <input onChange={handleChange}name="degreeLevel" placeholder='UNDERGRADUATE / POSTGRADUATE' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>
          
          <p>12th Details</p>
          <input onChange={handleChange}name="totalmarks" placeholder='TOTAL MARKS' style={{ marginRight : "10px", border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <>  </>
          <input onChange={handleChange}name="precentage" placeholder='PRECENTAGE' style={{marginRight : "10px", border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/> <>  </>
          <input onChange={handleChange}name="cutoff" placeholder='CUTOFF' style={{border: '1px solid #ccc', borderRadius: '4px', padding: '8px'}}/><br/>

          <br/>
          
          <button onClick={addItem} style = {{borderRadius: '10px', padding: '10px 20px', cursor: 'pointer' , marginLeft: '40%'}}>SUBMIT</button> 
          </Paper>
    </>
  )
}

export default Registration