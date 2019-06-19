const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const REQUIRED_VALIDATION_MESSAGE = '{PATH} is required';

const orderSchema = new Schema({
    customerId: {
        type: Schema.Types.ObjectId,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    // customerUsername: {
    //     type: Schema.Types.String,
    //     required: [true, REQUIRED_VALIDATION_MESSAGE]
    // },
    products: [],
    date: {
        type: Schema.Types.Date,
        required: [true, REQUIRED_VALIDATION_MESSAGE],
        default: Date.now()
    }
});

module.exports = mongoose.model('Order', orderSchema);