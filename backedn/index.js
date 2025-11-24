const express=require("express");
const cors=require("cors");
const mongoose=require("mongoose");
const Contact=require("./model/Contact");

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect("---").then(()=>console.log("Connected")).catch(()=>console.log(err));

app.get("/contact",async(req,res)=>{
    const s=await (req.query.q || "").toLowerCase();
    const r=await Contact.find({name:{$regex:s,$options:"i"}});
    res.json(r);    
})

app.post("/contact",async(req,res)=>{
    const {name,email}= req.body;
    await Contact.create({name,email});
    res.json({success:true});
})

app.put("/contact/:id",async(req,res)=>{
    const {name,email}= req.body;
    const {id}=req.params;
    await Contact.findByIdAndUpdate(id,{name,email});
    res.json({success:true});
})

app.delete("/contact/:id",async(req,res)=>{
    const {id}=req.params;
    await Contact.findByIdAndDelete(id);
    res.json({success:true});
})

app.listen(5000,()=>console.log("Running"));