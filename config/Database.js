const mongoose=require('mongoose');
require('dotenv').config();

const ConnectDb=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("MONGODB DATABASE CONNECTED")
    })
    .catch((e)=>{
        console.log(e);
    })
}
module.exports=ConnectDb;