const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const REQUIRED_VALIDATION_MESSAGE = '{PATH} is required';

const reviewSchema = new Schema({
    creatorUsername: {
        type: Schema.Types.String,
        // required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    content: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    lastModified: {
        type: Schema.Types.Date,
        required: [true, REQUIRED_VALIDATION_MESSAGE],
        default: Date.now()
    }
});

module.exports = mongoose.model("Review", reviewSchema);