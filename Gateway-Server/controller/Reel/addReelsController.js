const { fetchPOSTREQUEST } = require("../../utils/fetchServer")

const addReel = async (req, res) => {
    try {
        const { name, id, likes, URL } = req.body
        if (!name || !id || !likes || !URL) {
            return res.status(400).json({ message: "All fields are required" })
        }
        const data = await fetchPOSTREQUEST(
            "http://127.0.0.1:3000/reels/add-reel",
            { name, id, likes, URL }
        )
        return res.json({ message: data })
    } catch (error) {
        res.status(500).json({ error })
    }
}
module.exports = { addReel }