const mongoose = require('mongoose');

const reels = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    id: {
        type: String,
        require: true
    },
    likes: {
        type: Array,
        require: true
    },
    URL: {
        type: String,
        require: true
    }
}, {
    timestamps: true
})

const reelsData = mongoose.model("reels", reels)
module.exports = {reelsData}