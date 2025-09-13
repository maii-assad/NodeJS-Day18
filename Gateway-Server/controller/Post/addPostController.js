const { fetchPOSTREQUEST } = require("../../utils/fetchServer");

const addPost = async (req, res) => {
	try {
		const { name, id, comments } = req.body
        if (!name || !id || !comments) {
            return res.status(400).json({ message: "All fields are required" })
        }
        
		const data = await fetchPOSTREQUEST(
			"http://127.0.0.1:3000/post/add-post",
			{ name, id, comments }
		)
		return res.json({ message: data })
	} catch (error) {
		return res.status(500).json({ error })
	}
}
module.exports = { addPost }