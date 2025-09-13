const express = require('express')
const router = express.Router()

const { addReel } = require('../controllers/addReelController')
const { getReelByID } = require('../controllers/getReelByIDController')
const { getAllReels } = require('../controllers/getAllReelsController')


router.post('/add-new-reel', addReel)
router.get('/get-reel/:id', getReelByID)
router.get('/get-all-reels', getAllReels)


module.exports = router