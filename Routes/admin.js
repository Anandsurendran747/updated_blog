const express = require('express');
const Blog = require('../Models/blog');

const router = express.Router();

// Example route
router.get('/', (req, res) => {
    res.send('Admin Home');
});

router.post('/create-blog', (req, res) => {
    const { title, content } = req.body;
    console.log("hhjjg");

    console.log(content);

    try {
        const blog = new Blog({ title, content, author: "Admin" });
        blog.save()
            .then(() => res.status(201).send('Blog created successfully'))
            .catch(err => res.status(400).send('Error creating blog: ' + err.message));
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }



});

router.get('/view-blogs', async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
});

router.get('/blog/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
});

router.put('/edit-blog/:id', async (req, res) => {
    const { title, content } = req.body;
    try {
        const blog = await Blog.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);

    };
});
router.delete('/delete-blog/:id', async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        res.status(200).send('Blog deleted successfully');
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
});


module.exports = router;