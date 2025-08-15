import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Checklist = () => {
  const [listnew, setList] = useState([]);
 

  const fetchList = async () => {
    try {
      const response = await axios.get("http://localhost:5000/list");
      setList(response.data);
    } catch (error) {
      console.error("Error Viewing todo:", error);
    }
  };

  const deletefromback=async(id)=>{
      try {
        const delete1=await axios.delete(`http://localhost:5000/listdelete/${id}`);
        setList(listnew.filter(item => item._id !== id));
      } catch (error) {
        console.error("Error deleting todo:", error);
      }
  }


  useEffect(() => {
    fetchList();
    
  }, []);

  return (
    <div className="parentboss w-screen h-screen">
      {listnew.length > 0 ? (
        listnew.map((list) => (
          <div key={list._id} className='flex flex-col gap-1.5'>
            <div className='bg-amber-200 flex flex-col gap-2.5 border-2'><p>Task : {list.todotask}</p>
            <p>Importance :{list.rate}</p>
            <button className='border-2 border-amber-50 w-fit p-2 mb-2 rounded-2xl bg-red-600 text-white font-bold cursor-pointer' onClick={()=>deletefromback(list._id)}>Delete</button>
            {/* <button className='border-2 border-amber-50 w-fit p-2 px-4 mb-2 rounded-2xl bg-red-600 text-white font-bold cursor-pointer' >Edit</button> */}
            </div>
          </div>
        ))
      ) : (
        <p>No tasks available</p>
      )}
    </div>
  );
};

export default Checklist;