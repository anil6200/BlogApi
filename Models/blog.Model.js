const mongoose=require('mongoose');

const blogSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    subtitle:{
        type:String,
        required:false
    },
    description:{
        type:String,
        required:false
    },
    date:{
        type:Date,default:Date.now,
    },
    image:{
        type:String,    //file name of uploaded image
    }
},{timestamps:true});

module.exports=mongoose.model('Blog',blogSchema);