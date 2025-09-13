const { fetchGETREQUEST } = require('../../utils/fetchServer')

const getAllReels = async (req, res) => {
    try {
        const data = await fetchGETREQUEST('http://127.0.0.1:3000/reels/get-reels');
        return res.json({ message: data })
    } catch (error) {
        return res.status(500).json({ error })
    }
}

module.exports = { getAllReels }