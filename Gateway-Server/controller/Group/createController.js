const { fetchPOSTREQUEST } = require("../../utils/fetchServer")

const createGroup = async (req, res) => {
    try {
        const { name, id, members } = req.body
        if (!name || !id || !members) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const data = await fetchPOSTREQUEST(
            "http://127.0.0.1:3000/group/create-group",
            { name, id, members }
        )

        return res.json({ message: data })
    } catch (error) {
        return res.status(500).json({ error })
    }
}

module.exports = { createGroup }