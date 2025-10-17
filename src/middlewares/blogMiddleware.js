import blogService from "../services/blogService.js";

export async function isOwner(req,res,next) {
    const blogId = req.params.blogId;

    try{
        const blog = await blogService.getOne(blogId);

        if(!blog.owner?.equals(req.user.id)){
            return res.status(401).render('404', { error: 'Only creator can do this action!' });
        }
        next();

    }catch(err){
        return res.status(401).render('404', { error: 'No such blog!' });
    }    
} 