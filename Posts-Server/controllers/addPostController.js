const { postsData } = require("../models/posts")
const jwt = require("jsonwebtoken")

const addPost = async (req, res) => {
    try {
        const { name, id, comments } = req.body
        if (!name || !id || !comments) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const checkUser = jwt.verify(req.session.token, process.env.JWT_SECRET)
        if (!checkUser) {
            return res.status(400).json({ message: "Invalid token" })
        }

        const newPost = new postsData({
            name,
            id,
            comments
        })
        await newPost.save()
        return res.status(200).json({ message: "Post added successfully" })
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = { addPost }

