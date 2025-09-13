const mongoose = require("mongoose")

const posts = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    id: {
        type: String,
        required: true
    },
    comments: {
        type: Array,
        required: true
    }
}, {
    timestamps: true
})

const postsData = mongoose.model("posts", posts)
module.exports = {postsData}
