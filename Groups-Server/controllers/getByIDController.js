const { groupsData } = require("../models/groups")

const getGroup = async (req,res) => {
    try {
        const {id} = req.params
        if (!id) {
            return res.status(400).json({message: "ID is required"})
        }

        const group = await groupsData.findById(id)
        if (!group) {
            return res.status(400).json({message: "Group not found"})
        }

        return res.status(200).json(group)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

module.exports = { getGroup }
