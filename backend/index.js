const express = require("express")
const {sql} = require("./models/connection")
const { getData,sendData }=require("./models/queries")
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cors());




app.post("/add",(req,res)=>{
console.log("data received in backend",req.body)
sendData(req.body);
res.send("successfull");
});

app.get("/",async(req,res)=>{
    // data= await getData();
    // console.log(data)
    res.send("working fine ");
})

app.listen(3000,()=>{
    console.log("server working on port 3000");
})