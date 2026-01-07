import React, { useState } from 'react'

const Addtask = () => {

  const[data,setdata]=useState({TaskTitle:"",TaskDescription:"",TaskStatus:"",priority:"", dueDate:""})
  return (
    <>
    <div className='w-75 m-auto border border-info rounded p-5 mt-3'>
    <form action="">
    <label htmlFor="">TaskTitle :</label><br />
    <input type="text" placeholder=' Enter Tittle' name='TaskTitle' /> <br /><br />

     <label htmlFor="">TaskDescription :</label><br />
    <input type="text" placeholder=' TaskDescription' name='TaskStatus' /><br /><br />

     <label htmlFor="">TaskStatus :</label><br />
    <input type="text" placeholder='taskStatus' name='' /><br /><br />

     <label htmlFor="">priority :</label><br />
    <input type="text" placeholder='priority' name='priority' />  <br /><br />

    <label htmlFor="">dueDate :</label><br />
    <input type="date" placeholder='Enter Date' name='' />

    <button type="button" class="btn btn-primary mt-5 ms-5" >Submit Data</button>
    
    
    </form></div>
    </>
  )
}

export default Addtask
