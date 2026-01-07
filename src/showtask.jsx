import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Showtask =() => {

 const[data,setData]=useState([])

    const getData=async () =>{

    try{
            const res= await axios.get('http://localhost:3000/taskss')
            console.log(res.data)
            setData(res.data)
    }catch(err){

        console.log(err)
    }
}

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
 
 <button type="button" class="btn btn-primary mt-5 ms-5" onClick={()=>getData()}>View Data</button>

  {data.map((val) => {
      return (


          <div className='border border-primary mx-auto m-5 w-75 p-4 rounded'>
           <h2>TaskTitle : <mark>{val.taskTitle}</mark> </h2>
           <h3>TaskDescription :<mark>{val.taskDescription} </mark> </h3>
           <h4>TaskStatus :<mark>{val.taskStatus}</mark> </h4>
           <h4>Priority :<mark>{val.priority} </mark></h4>
           <h4>DueDate :<mark> {val.dueDate}</mark></h4>
        </div>
      )})}
   </>

   
  )


}
export default Showtask
