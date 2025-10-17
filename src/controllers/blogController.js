import { Router } from "express";
import { isAuth, isGuest } from '../middlewares/authMiddleware.js'
import { isOwner } from '../middlewares/blogMiddleware.js'
import { getErrorMessage } from '../utils/errorUtils.js'
import blogService from '../services/blogService.js'

const blogController = Router();

blogController.get('/catalog', async (req, res) => {
    const allBlogs = await blogService.getAll();
    res.render('blogs/catalog', { blogs: allBlogs });
})

blogController.get('/create', isAuth, (req, res) => {
    res.render('blogs/create');
})

blogController.post('/create', isAuth, async (req, res) => {
    const blogData = req.body;
    const userId = req.user.id;

    try {
        const blog = await blogService.create(blogData, userId);
        res.redirect('/blogs/catalog');
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('blogs/create', { error: errorMessage, blog: blogData });
    }
})

blogController.get('/:blogId/details', async (req, res) => {
    const blogId = req.params.blogId;

    try {
        const blog = await blogService.getOne(blogId);
        const isOwner = req.user?.id == blog.owner.id;
        const isRecomended = blog.followList.some(follower => follower.equals(req.user?.id));
        const recomendersList = blog.followList.map(r => r.email).join(', ');
        
        res.render('blogs/details', { blog, isOwner, isRecomended, recomendersList });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('404', { error: errorMessage });
    }
})

blogController.get('/:blogId/follow', isAuth, async (req, res) => {
    const blogId = req.params.blogId;
    const userId = req.user.id;

    try {
        const blog = await blogService.follow(blogId, userId);
        res.redirect(`/blogs/${blogId}/details`);
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('404', { error: errorMessage });
    }
})

blogController.get('/:blogId/delete', isAuth, isOwner, async (req, res) => {
    const blogId = req.params.blogId;

    try {
        await blogService.delete(blogId);
        res.redirect(`/blogs/catalog`);
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('404', { error: errorMessage });
    }
})

blogController.get('/:blogId/edit', isAuth, isOwner, async (req, res) => {
    const blogId = req.params.blogId;

    try {
        const blog = await blogService.getOne(blogId);
        res.render('blogs/edit', { blog });
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.status(400).render('404', { error: errorMessage });
    }
})

blogController.post('/:blogId/edit', isAuth, isOwner, async (req, res) => {
    const blogId = req.params.blogId;
    const blogData = req.body;

    try {
        await blogService.edit(blogId, blogData);
        res.redirect(`/blogs/${blogId}/details`);
    } catch (err) {
        const errorMessage = getErrorMessage(err);
        res.render('blogs/edit', { blog: blogData, error: errorMessage });
    }
})

export default blogController;