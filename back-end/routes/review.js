const express = require('express');
const authCheck = require('../config/auth-check');
const Review = require('../models/Review');
const Fragrance = require('../models/Fragrance');
const User = require('../models/User');
const router = new express.Router();

router.post('/create/:id', authCheck, (req, res) => {
  const fragranceId = req.params.id;
  const review = req.body.review;
  const username = req.body.creatorUsername;

  if (review.length < 10 || review.length > 1000) {
    return res.status(400).json({
      message: 'Review must be at least 10 and less than 1000 characters in length.',
      isValid: false
    });
  }

  Fragrance
    .findById(fragranceId)
    .then(fragrance => {
      if (!fragrance) {
        return res.status(404).json({
          message: 'Fragrance not found.',
          isValid: false
        });
      }

      let reviewObj = {
        content: review,
        creatorUsername: username
      };

      Review
        .create(reviewObj)
        .then(review => {

          let reviews = fragrance.reviews;
          reviews.push(review._id);
          fragrance.reviews = reviews;

          fragrance
            .save()
            .then((fragranceReview) => {
              res.status(201).json({
                message: 'Review added successfully.',
                isValid: true,
                data: fragranceReview
              });
            })
            .catch((err) => {
              return res.status(400).json({
                message: 'Something went wrong.',
                isValid: false
              });
            });
        })
        .catch((fragranceReview) => {
          return res.status(201).json({
            message: 'Review added successfully.',
            data: fragranceReview,
            isValid: true
          });
        });
    })
    .catch((err) => {
      return res.status(400).json({
        message: 'Something went wrong.',
        isValid: false
      });
    });
});

router.get('/fragrance/:id', (req, res) => {
  const fragranceId = req.params.id;

  Fragrance
    .findById(fragranceId)
    .then((fragrance) => {
      Review
        .find({
          _id: fragrance.reviews
        })
        .sort({ '_id': 'descending' })
        .then((reviews) => {
          res.status(200).json(reviews);
        });
    });
});

router.delete('/delete/:id', authCheck, (req, res) => {
  const id = req.params.id;
  const userId = req.userId;
  const dbAdminId = User.find({
    _id: userId
  })._conditions._id;
  // if (req.user.roles.indexOf('Admin') > -1) {
  if (userId === dbAdminId) {
    Review
      .findByIdAndDelete(id)
      .then(() => {
        return res.status(200).json({
          message: 'Review deleted successfully.',
          isValid: true
        });
      })
      .catch(() => {
        return res.status(404).json({
          message: 'Review does not exist.',
          isValid: false
        });
      });
  } else {
    return res.status(400).json({
      message: 'Invalid credentials.',
      isValid: false
    });
  }
});

module.exports = router;