const express=require("express");   //express ae farmework chhe used for make server.
const cors=require("cors");    ///for security and check api correct or not.
const mongoose=require("mongoose");  //for connect with MongoDB.
require("dotenv").config();   //import the .env file



const Student=require('./models/Student');
const student = require("./models/Student");

const app=express(); //app is variable.
app.use(express.json());
app.use(cors());

//Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)  //MONGODB_URL-used for the connection
    .then(()=>{
        console.log("Connected to MongoDB");
    })
    .catch((err)=>{
        console.log("Error Connecting to MongoDB.");
    })

    app.post("/Student",async(req,res)=>{
        console.log("Request body:",req.body);

        try{
            // const {std}=req.body;
            // const collectionName="students_std" + std;
            // const Student=getStudent(collectionName);

            const newstudent=await Student.create(req.body);
            return res.status(201).json(newstudent);
        }catch(err){
            return res.status(400).json({error:err.message});
        }
    });

    app.get("/",async(req,res)=>{
        res.send("Hello World");
    });

    app.get("/api/Student",async(req,res)=>{
        try{
            const data=await Student.find(req.query);
            res.status(200).json({data});
            console.log("data",data)
        }catch(err){
            res.status(500).json({error:err.message});
        }
    })


    app.put("/api/Studentupdate/:id",async(req,res)=>{
        try{
           const id=req.params.id;
           console.log("id",id);
           console.log("body",req.body);
           const userexsits=await Student.findById(id)
           if(!userexsits){
            return res.status(404).json({message:"User Not Found."});
           }
           const update=await Student.findByIdAndUpdate(id,req.body,{new:true});
           res.status(201).json(update);
           console.log("update",update)
        }catch(err){
            res.status(500).json({err:"Internal Server Error."});
        }
    })

    app.delete("/api/Studentdelete/:id",async(req,res)=>{
        try{
            const id=req.params.id;
            const userexsits=await Student.findById(id)
            if(!userexsits){
                return res.status(404).json({message:"User Not Found."})
            }
            const userdelete=await Student.findByIdAndDelete(id,req.body,{new:true});
            res.status(201).json(userdelete);
            console.log("Delete",userdelete)

        }catch(err){
            res.status(500).json({err:"Internal Server Error."});
        }
    })


    app.listen(5000,()=>{
        console.log("Server is Running.")
    })

