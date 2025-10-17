import Blog from '../models/Blog.js'

export default {
    create(blogData, userId) {
        blogData.owner = userId;
        return Blog.create(blogData);
    },

    getAll() {
        return Blog.find();
    },

    getLatest() {
        return Blog.find().sort({ _id: -1 }).limit(3);
    },

    getOne(blogId) {
        const blog = Blog.findById(blogId)
            .populate({ path: 'owner', select: 'email' })
            .populate({ path: 'followList', select: 'email' });

        if (!blog) {
            throw new Error('Blog not found');
        }
        return blog;
    },

    async follow(blogId, userId) {
        const blog = await Blog.findById(blogId);

        if (!blog) {
            throw new Error('Blog not found');
        }

        if (blog.owner.equals(userId)) {
            throw new Error('The owner of the blog can not recomend it')
        }

        if (blog.followList.some(id => id.equals(userId))) {
            throw new Error('You have already recommended this blog');
        }

        blog.followList.push(userId)
        await blog.save();
        // return Blog.findByIdAndUpdate(blogId,
        //     { $addToSet: { followList: userId } },
        //     { new: true }
        // );
        return blog;
    },

    delete(blogId) {
        return Blog.findByIdAndDelete(blogId);
    },

    edit(blogId, blogData) {
        const opt = { runValidators: true }
        return Blog.findByIdAndUpdate(blogId, blogData, opt);
    },

    getFollowedBlogs(userId) {
        const blogs = Blog.find({ followList: userId });
        return blogs;
    },

    getCreatedBlogs(userId) {
        const blogs = Blog.find({ owner: userId });
        return blogs;
    }


};