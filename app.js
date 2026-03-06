const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const Contact = require("./contactModel")

const app = express()

app.use(cors())
app.use(express.json())

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err => console.log(err))

// API for contact form
app.post("/contact", async (req,res)=>{

const contact = new Contact({
name:req.body.name,
email:req.body.email,
message:req.body.message
})

await contact.save()

res.json({message:"Message saved successfully"})

})

app.listen(5000, ()=>{
console.log("Server running on port 5000")
})