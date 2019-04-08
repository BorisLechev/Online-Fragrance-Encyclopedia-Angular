const express = require('express');
const Fragrance = require('../models/Fragrance');
const User = require('../models/User');
const router = new express.Router();

router.get('/all', (req, res) => {
  User
    .find()
    .then(users => {
      res.status(200).json(users);
    });
});

router.get('/', (req, res) => {
  User
    .count({})
    .then(users => {
      Fragrance
        .count({})
        .then(fragrances => {
          res.status(200).json({
            fragrances,
            users
          });
        });
    });
});

module.exports = router;