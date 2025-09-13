const express = require('express')
const router = express.Router()

const { addReels } = require('../controllers/addReelsController')
const { getReelByID } = require('../controllers/getReelsIDController')
const { getAll } = require('../controllers/getReelsController')


router.post('/add-new-reel', addReels)
router.get('/get-reel/:id', getReelByID)
router.get('/get-all-reels', getAll)


module.exports = router