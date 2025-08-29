const express=require('express');
const router=express.Router();
const upload=require('../MulterMiddlewareSetup/uploadMiddleware');
const {createBlog ,getBlogs ,updateBlog ,deleteBlog}=require('../Controller/blog.controller');

router.post('/createBlog',upload.single("image"),createBlog);
router.get('/GetAllBlogs',getBlogs);
router.put('/UpdateBlog/:id',upload.single("image") ,updateBlog);
router.delete('/deleteBlog/:id',deleteBlog)





module.exports=router;