const express = require('express')
const router = express.Router()

const { createGroup } = require('../controllers/createController')
const { getGroup } = require('../controllers/getByIDController')
const { addPost } = require('../controllers/addPostController')

router.get('/get-group/:id', getGroup)
router.post('/create-group', createGroup)
router.post('/add-post-to-group', addPost)


module.exports = router