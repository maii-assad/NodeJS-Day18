const { reelsData } = require("../models/reels")

const addReels = async (req, res) => {
    try {
        const { name, id, likes, URL } = req.body
        if (!name || !id || !likes || !URL) {
            return res.status(400).json({ message: "All fields are required" })
        }

        if (URL.startsWith("https://www.")) {
            return res.status(400).json({ message: "Invalid URL" })
        }

        const checkReels = await reelsData.findOne({ name: name })
        if (checkReels) {
            return res.status(400).json({ message: "Reel already exists" })
        }

        const newReels = new reelsData({
            name,
            id,
            likes,
            URL
        })
        await newReels.save()
        return res.status(200).json({ message: "Reel added successfully" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = { addReels }