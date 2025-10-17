import { Schema, model } from "mongoose";

const blogSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        minLength: [5, 'Minimum length of title is 5 char'],
    },
    image: {
        type: String,
        required: [true, 'Image is required'],
        match: [/^https?:\/\/.+/, 'The Blog Image should start with http:// or https://'],


    },
    content: {
        type: String,
        required: [true, 'Please enter content'],
        minLength: [10, 'The Content should be a minimum of 10 characters long'],

    },
    blogCategory: {
        type: String,
        required: [true, 'Please enter Blog Category'],
        minLength: [3, 'The Category should be a minimum of 3 characters long'],

    },
    followList: [{
        type: Schema.Types.ObjectId,
        ref: 'User'

    }],
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

const Blog = model('Blog', blogSchema);

export default Blog;