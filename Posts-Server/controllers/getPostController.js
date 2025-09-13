const {postsData} = require("../models/posts")

const getPost = async(req, res) => {
    try {
        const {id} = req.params
        if (!id) {
            return res.status(400).json({message: "ID is required"})
        }
        const post = await postsData.findById(id)
        return res.status(200).json({post})
    }
    catch (error) {
        return res.status(500).json({message: error.message})
    }
}

module.exports = {getPost}
