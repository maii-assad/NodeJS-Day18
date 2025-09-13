const { fetchPOSTREQUEST } = require('../../utils/fetchServer');

const addPost = async (req, res) => {
    try {
        const { groupID, postID } = req.body
        if (!groupID || !postID) {
            return res.status(400).json({ error: 'All inputs are required' })
        }

        const response = await fetchPOSTREQUEST(`http://localhost:3000/group/add-post`, { groupID, postID })
        return res.json(response)
    } catch (error) {
        return res.status(500).json({ error: 'Failed to add post' })
    }
}

module.exports = { addPost }
