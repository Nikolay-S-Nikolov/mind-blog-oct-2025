import { Router } from "express";
import blogService from "../services/blogService.js";

const homeController = Router();

homeController.get('/', async (req, res) => {
    const blogs = await blogService.getLatest()
    res.render('home', {blogs});
})

export default homeController;