const { fetchGETREQUEST } = require('../../utils/fetchServer')

const getGroup = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ message: 'Group ID is required' })
        }
        const data = await fetchGETREQUEST(`http://127.0.0.1:3000/group/get-group/${id}`)
        return res.json({ message: data })
    } catch (error) {
        return res.status(500).json({ error })
    }
}

module.exports = { getGroup }