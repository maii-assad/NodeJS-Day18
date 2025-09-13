const { groupsData } = require("../models/groups")
const jwt = require("jsonwebtoken")


const createGroup = async (req,res) => {
    try {
        const {name,id,members} = req.body
        if (!name || !id || !members) {
            return res.status(400).json({message: "All fields are required"})
        }

        const checkUser = jwt.verify(req.session.token, process.env.JWT_SECRET)
        if (!checkUser) {
            return res.status(400).json({message: "Invalid token"})
        }

        const checkGroup = await groupsData.findOne({name: name})
        if (checkGroup) {
            return res.status(400).json({message: "Group already exists"})
        }

        const newGroup = new groupsData({
            name,
            title,
            description,
            creator: checkUser.email
        })
        await newGroup.save()

        return res.status(200).json({message: "Group created successfully"})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

module.exports = { createGroup }
