const express = require('express')
const router = express.Router()

const { addPost } = require('../controllers/addPostController')
const { getPost } = require('../controllers/getPostController')
const { deletePost } = require('../controllers/deletePostController')

router.get('/get-post/:id', getPost)
router.post('/add-post', addPost)
router.delete('/delete-post/:id', deletePost)

module.exports = router