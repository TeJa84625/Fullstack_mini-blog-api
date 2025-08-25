const express = require('express');
const router = express.Router();
const { createPost, getPosts, getPostById, updatePost, deletePost } = require('../controllers/postController');
const { checkAuth } = require('../middleware/auth');

router.post('/', checkAuth, createPost);
router.get('/', getPosts);
router.get('/:id', getPostById);
router.put('/:id', checkAuth, updatePost);
router.delete('/:id', checkAuth, deletePost);

module.exports = router;
