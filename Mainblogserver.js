const express=require('express');
const app=express();
app.use(express.json());
const ConnectDb=require('./config/Database');
require('dotenv').config();
const PORT=process.env.PORT ||1000;



const route=require('./Routes/blog.route');
app.use('/api',route)





app.listen(PORT,()=>{
    console.log(`PORT STARTED AT ${PORT}`)
    ConnectDb();
})

app.get('/',(request,response)=>{
    response.send("DEFAULT ROUTE");
})