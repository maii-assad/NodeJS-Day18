const { groupsData } = require("../models/groups")
const jwt = require("jsonwebtoken")

const addPost = async (req,res) => {
    try {
        const {postID, groupID} = req.body
        if (!postID || !groupID) {
            return res.status(400).json({message: "All fields are required"})
        }   

        const checkGroup = await groupsData.findById(groupID)
        if (!checkGroup) {
            return res.status(400).json({message: "Group not found"})
        }

        checkGroup.posts.push(postID)
        await checkGroup.save()
        return res.status(200).json({message: "Post added successfully"})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

module.exports = { addPost }
