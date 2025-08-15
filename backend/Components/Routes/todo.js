const todomodel = require("../Modals/inp");
const express=require("express");
const router=express.Router();

router.post('/todo',async(req,res)=>{
    try {
        const {todotask,rate}=req.body;
        if(!todotask) return res.status(400).json('Add a task');
        const addtodo = new todomodel({ todotask, rate });
        const savedTodo = await addtodo.save();

        res.status(200).json({message:'Todo Created !!',data:savedTodo});
    } catch (error) {
        console.error("Error creating todo:", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
})

router.delete('/listdelete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletetodo = await todomodel.findByIdAndDelete(id);

    if (!deletetodo) {
      return res.status(404).json({ message: 'Todo not found or already deleted' });
    }

    res.status(200).json({ message: 'Todo deleted successfully', data: deletetodo });
  } catch (error) {
    console.error("Error deleting todo:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put('/todoedit/:id',async(req,res)=>{

  try {
    const {id}=req.params;
    const {todotask,rate}=req.body;
    const updatebody={todotask,rate}
    const getid=await todomodel.findByIdAndUpdate(id,updatebody,{new:true});
    if(!getid) return res.status(404).json({ message: 'Todo not found Unable to Edit' });
    res.status(200).json({ message: 'Todo Updated successfully', data: getid });
  } catch (error) {
    console.error("Error in Update:",error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
})

router.get('/list',async(req,res)=>{
  try {
    const recive=await todomodel.find();
    res.status(200).json(recive)
  } catch (error) {
    console.error("Error fetching todos:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
})

module.exports=router;