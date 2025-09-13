const {postsData} = require("../models/posts")

const deletePost = async(req, res) => {
    try {
        const {id} = req.params
        if (!id) {
            return res.status(400).json({message: "ID is required"})
        }
        
        await postsData.findByIdAndDelete(id)
        return res.status(200).json({message: "Post deleted successfully"})
    }
    catch (error) {
        return res.status(500).json({message: error.message})
    }
}

module.exports = {deletePost}