const mongoose=require("mongoose");
const contactSchema=new mongoose.Schema({id:Date.now(),
    name:String,
    email:String,
  });
module.exports=mongoose.model("Contact",contactSchema); 



