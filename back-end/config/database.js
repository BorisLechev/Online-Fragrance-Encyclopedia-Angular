const mongoose = require('mongoose');
const User = require('../models/User');
const Fragrance = require('../models/Fragrance');

mongoose.Promise = global.Promise;

module.exports = () => {
    mongoose.connect('mongodb://localhost:27017/Fragrance-Encyclopedia-DB-Angular', {
        useNewUrlParser: true
    });

    const db = mongoose.connection;

    db.once('open', err => {
        if (err) {
            console.log(err);
        }

        console.log('Database ready');
        User.seedAdminUser();
        Fragrance.seedFragrances();
    });

    db.on('error', reason => {
        console.log(reason);
    });
};