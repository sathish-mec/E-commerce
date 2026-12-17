import React from 'react'
import axios from 'axios'
import { useEffect , useState} from 'react'

const OrderTracking = () => {

    const [order,setOrder] = useState([]);
    const [search,setSearch]= useState("");
     
    useEffect(()=>{
        axios.get("http://localhost:5000/admin")
           .then((res)=>{setOrder(res.data)})
    } , [])
    console.log(order)

    // const posting = ()=>{
    //   axios.post("http://localhost:5000/contact" ,
    //     {
    //       "name" : "Sathish" , 
    //       "age" : "20"
    //   })
    // }

    const filteredvalue = order.filter((item)=>item.orderId.toString().includes(search))

  return (
    <div>

      <input onChange={((e)=>setSearch(e.target.value))}/>

      {search &&
        filteredvalue.map((i)=>{
          return(
            <>
            <p>{i.orderStatus}</p>
            </>
          )
        })
      }

      {/* <button onClick={posting}>Click</button> */}
  

    </div>
  )
}

export default OrderTracking