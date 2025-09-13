const { fetchDELETEREQUEST } = require('../../utils/fetchServer');

const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ message: 'Post ID is required' })
        }
        const data = await fetchDELETEREQUEST(`http://127.0.0.1:3000/post/delete-post/${id}`)
        return res.json({ message: data })
    } catch (error) {
        return res.status(500).json({ error })
    }
}

module.exports = { deletePost }