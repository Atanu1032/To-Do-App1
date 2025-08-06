const  mongoose= require('mongoose');
const FormDataSchema= new mongoose.Schema({
  text:{
    type:String,
    required:true,
  },
  completed:{
    type: Boolean,
    default: false,
  },
  createdAt:{
    type : DataTransfer,
    default: Date.now,
  }  
});

const FormDataModel= mongoose.model('Todo_list', FormDataSchema);

module.exports= FormDataModel;