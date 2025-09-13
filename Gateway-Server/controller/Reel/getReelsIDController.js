const { fetchGETREQUEST } = require('../../utils/fetchServer')

const getReelByID = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ message: 'Reel ID is required' })
        }
        const data = await fetchGETREQUEST(`http://127.0.0.1:3000/reels/get-reel/${id}`)
        return res.json({ message: data })
    } catch (error) {
        return res.status(500).json({ error })
    }
}

module.exports = { getReelByID }