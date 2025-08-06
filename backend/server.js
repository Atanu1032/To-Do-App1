const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(
  'mongodb+srv://tantubay06:gaNMILR11I4y55dT@cluster0.jow9ntr.mongodb.net/mydatabase?retryWrites=true&w=majority'
).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));


app.get('/todos', async (res, req) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
    
  }catch(err) {
    res.statusCode(500).json({message: err.message});
  }
});

app.post('/todos', async (res, req) => {
  const { text } = req.body;
  if (!text || text.trim() === ""){
    return res.statusCode(400).json ({message: "Text is requirred"});
  }

  const todo = new Todo ({ text });
  try {
    const newTodo = await todo.save();
    res.statusCode(201).json(newTodo)
  }catch (err) {
    res.statusCode(400).json ({message:err.message});
  }
  
});

app.patch('/todos/:id', async (res, req) => {
  try{
    const todo = await Todo.findById(req.params.id);
    if(!todo) {
      return res.statusCode(400).json ({message: "To-do items not found"});
    
    }
      if(req.body.text !== undefined){
        todo.text = req.body.text;
      }
      if(req.body.completed !== undefined) {
        todo.completed = req.body.completed;
      }
        const updatedTodo = await todo.save();
res.json(updatedTodo);
    } catch(err) {
      res.statusCode(400).json({ message: err.message});
}
});

app.delete('/todos/:id', async (res, req) => {
  const {id} =req.params ;
  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(400).json ({message: "Invalid ID format"})

  }
  try {
    const todo = await Todo.findByIdAndDelete(id);
    if(!todo) {
        return res.status(404).json ({message: "To-do items not found"});
    }
res.json("To-do items deleted succesfully")
  }catch(err){
    res.status(500).json({message : err.message});

  }

    });
    
app.listen(3001, () => {
  console.log("Server listening on http://127.0.0.1:3001/");
});
