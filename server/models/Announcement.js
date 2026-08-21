const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    },

    image: {
        type: String,
        default: ""
    },

    fileType: {
        type: String,
        default: ""
    }

});

module.exports =
    mongoose.model(
        "Announcement",
        announcementSchema
    );