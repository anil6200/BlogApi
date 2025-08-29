const Blog = require('../Models/blog.Model');

//Now create Blog

exports.createBlog = async (request, response) => {
    try {
        const blog = new Blog({
            title: request.body.title,
            subtitle: request.body.subtitle,
            description: request.body.description,
            date: request.body.date,
            image: request.file ? request.file.filename : null
        });
        const saved = await blog.save();
        response.status(201).json({
            success: true,
            saved: saved,
            message: "create and upload successfully"
        })
    } catch (e) {
        response.status(500).json({
            success: false,
            message: e.message
        })
    }
}

exports.getBlogs = async (request, response) => {
    const blog = await Blog.find();
    response.status(200).json({
        success: true,
        blog: blog,
        message: "All blogs details"
    })
}

exports.updateBlog = async (request, response) => {
    try {
        const updateData = { ...request.body };    //copy
        if (request.file) updateData.image = request.file.filename;
        const updatedBlog = await Blog.findByIdAndUpdate(request.params.id, updateData, { new: true });
        response.status(201).json({
            success: true,
            updatedBlog:updatedBlog,
            message:"Data updation done"

        })
    }catch(e){
        response.status(500).json({
            success:false,
            message:e.message
        })
    }
}

exports.deleteBlog=async(request,response)=>{
    
    await Blog.findByIdAndDelete(request.params.id);
    response.status(200).json({
        success:true,
        message:"Blog deleted"
    })

    
}