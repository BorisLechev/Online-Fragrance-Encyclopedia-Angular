const mongoose = require('mongoose');
const encryption = require('../utils/encryption');
const Schema = mongoose.Schema;

const REQUIRED_VALIDATION_MESSAGE = '{PATH} is required';

const userSchema = new Schema({
    email: {
        type: Schema.Types.String,
        required: true,
        unique: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    username: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE],
        unique: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    password: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    salt: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    roles: [{
        type: Schema.Types.String
    }],
    orders: [{
        type: Schema.Types.ObjectId,
        default: [],
        ref: 'Order'
    }]
});

userSchema.method({
    authenticate: function (password) {
        return encryption.generateHashedPassword(this.salt, password) === this.password;
    }
});

const User = mongoose.model('User', userSchema);

User.seedAdminUser = async () => {
    try {
        let users = await User.find();
        if (users.length > 0) return;

        const salt = encryption.generateSalt();
        const password = encryption.generateHashedPassword(salt, '12345678');

        return User.create({
                email: 'admin@admin.com',
                username: "Admin",
                salt: salt,
                password: password,
                roles: ['Admin']
            })
            .then(() => console.log('Seeded Admin successfully.'));
    } catch (e) {
        console.log(e);
    }
};

module.exports = User;