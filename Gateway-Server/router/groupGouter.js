const express = require('express')
const router = express.Router()

const { createGroup } = require('../controller/Groups/createController')
const { getGroup } = require('../controller/Groups/getByIDController')
const { addPost } = require('../controller/Groups/addPostController')

router.get('/get-group/:id', getGroup)
router.post('/create-group', createGroup)
router.post('/add-post-to-group', addPost)


module.exports = router