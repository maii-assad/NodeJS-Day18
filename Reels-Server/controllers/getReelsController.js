const { reelsData } = require('../models/reels')

const getAll = async (req, res) => {
    try {
        const reels = await reelsData.find()
        res.status(200).json({ message: "Reels found", reels })
    } catch (error) {
        res.status(500).json({ message: error })
    }
}

module.exports = { getAll }