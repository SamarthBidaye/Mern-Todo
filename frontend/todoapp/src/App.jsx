import React, { useEffect, useState } from 'react'
// import './App.css'
import './index.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function App() {
  const [createtodo,settodo]=useState("")
  const [range,setrange]=useState('');
  const [store,settodostore]=useState([]);
  const [list ,setlist]=useState([]);
  const navigate=useNavigate();
console.log(store)

  // function validations(){
  //   if(createtodo===""){
  //     alert('Todo cant be blank')
  //   }
  // }
  // validations();

  const createTodo=async()=>{
    try {
      const response=await axios.post("http://localhost:5000/todo",{todotask:createtodo,rate:range});
      settodostore([...store, response.data]);
    
      settodo("")
      setrange("")
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  }
  
  const listview=async()=>{
    try {
      const listrender = await axios.get("http://localhost:5000/list");
      setlist(listrender.data);
    } catch (error) {
      console.error("Error Viewing todo:", error);
    }
  }

  useEffect(()=>{
    listview();
  },[])

  return (
    <>
      <div className='parentboss h-screen w-screen flex justify-between gap-1.5'>
        <div className=' -2 w-[50%] flex justify-center items-center'>
          <img className='imgpop' src='https://imgs.search.brave.com/ioSFr1MZlN1JlYswUVhpdVpkMcKBzryFawDvu3bRGyo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG5p/Lmljb25zY291dC5j/b20vaWxsdXN0cmF0/aW9uL3ByZW1pdW0v/dGh1bWIvd29tYW4t/cHJlcGFyZXMtYnVz/aW5lc3MtdG9kby1s/aXN0LTExMzI5NjEx/LTkwODQyNjAucG5n'/>
        </div>
        <div className=' w-[50%] flex justify-center items-center'>
          <div className=' -2 p-3.5 rounded-2xl todoframe'>
            <p className='text-center text-5xl  font-normal text-white mb-3'>WELCOME TO TODO APP</p>
            <p className='text-left text-3xl font-sans font-normal text-blue-50 mb-1'>Mark your important tasks here to Remember it.</p>
            <p className='text-center text-xl text-violet-700'>Keep Things up to date.</p>
            <div className='inpfeeds  mt-8 flex justify-center items-center flex-col gap-4.5'>
              <input  className='p-2 w-[80%] todoinp rounded-2xl ps-4' value={createtodo} onChange={(e)=>settodo(e.target.value)} type='text' placeholder='Add todo item....'/>
              <input  className='p-2 w-[80%] todoinp rounded-2xl ps-4' value={range} onChange={(e)=>setrange(e.target.value)} type='number' placeholder='Rate the Work on Priority'/>
              <button className={`p-3 bg-black cursor-pointer text-white text-xl rounded-2xl btn`} onClick={createTodo} type='button'>Add Task</button>
              <button onClick={()=>navigate('/list')}>View Todos</button>
          </div>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default App
