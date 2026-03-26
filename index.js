const express=require('express')
const {dbConnect}=require('./connect')
require('dotenv').config()
const urlRoutes=require('./routes/url')

const app=express()
app.use(express.json())

app.use("/", urlRoutes);

const port=process.env.port
dbConnect(process.env.dburl)


app.get('/',(req,res)=>{
    return res.send('Hello from server')
})
 
app.listen(port,()=>{
    console.log(`port is running on ${process.env.port}`) 
})