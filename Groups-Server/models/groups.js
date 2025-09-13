const mongoose = require("mongoose")

const groups = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    id: {
        type: String,
        required: true
    },
    members: {
        type: Array,
        required: true
    }
}, {
    timestamps: true
})

const groupsData = mongoose.model('groups', groups)
module.exports = { groupsData }