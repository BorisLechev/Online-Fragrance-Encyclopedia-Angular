const express = require('express');
const authCheck = require('../config/auth-check');
const Fragrance = require('../models/Fragrance');
const User = require('../models/User');
const router = new express.Router();

const namePattern = /^[A-Z][\s\S]{2,30}$/;
const imageUrlPattern= /^(https:)([/|.|\w|\s|-])*\.(?:jpg|png)$/;

function validateFragranceForm(inputForm) {
  const errors = {};
  let validationResult = true;
  let message = '';

  inputForm.price = parseFloat(inputForm.price);

  if (typeof inputForm.name !== 'string' || !namePattern.test(inputForm.name)) {
    errors.name = 'Invalid fragrance name.';
    message = 'Invalid fragrance name.';
    validationResult = false;
  }

  if (inputForm.fragranceType !== 'Eau de Parfum' && inputForm.fragranceType !== 'Eau de Toilette' && inputForm.fragranceType !== 'Eau de Cologne' && inputForm.fragranceType !== 'Pour Homme' && inputForm.fragranceType !== 'Parfum') {
    errors.fragranceType = 'Invalid fragrance type.';
    message = 'Invalid fragrance type.';
    validationResult = false;
  }

  // if (inputForm.baseNotes.split(',').length < 2 || inputForm.baseNotes.indexOf(',') === -1 || inputForm.baseNotes === '') {
  //   errors.baseNotes = 'Base notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   message = 'Base notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   validationResult = false;
  // }

  // if (inputForm.middleNotes.split(',').length < 2 || inputForm.middleNotes.indexOf(',') === -1 || inputForm.middleNotes === '') {
  //   errors.middleNotes = 'Middle notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   message = 'Middle notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   validationResult = false;
  // }

  // if (inputForm.topNotes.split(',').length < 2 || inputForm.topNotes.indexOf(',') === -1 || inputForm.topNotes === '') {
  //   errors.topNotes = 'Top notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   message = 'Top notes input must contain between 2 and 10 notes, separated by comma and space.';
  //   validationResult = false;
  // }

  if ((inputForm.sex !== 'Male' && inputForm.sex !== 'Female' && inputForm.sex !== 'Unisex' && inputForm.sex !== 'Other')) {
    errors.sex = 'Category must be one of these Male, Female, Unisex or Other';
    validationResult = false;
  }

  if (typeof inputForm.description !== 'string' || inputForm.description.length < 20 || inputForm.description.length > 1000) {
    errors.description = 'Description must be at least 20 characters and less than 1000 characters in length.';
    message = 'Description must be at least 20 characters and less than 1000 characters in length.';
    validationResult = false;
  }

  if (inputForm.bottleSize < 2 || inputForm.bottleSize > 200) {
    errors.bottleSize = 'Bottle size must be at least 2 ml and less than 200 ml.';
    message = 'Bottle size must be at least 2 ml and less than 200 ml.';
    validationResult = false;
  }

  if (inputForm.price < 10 || inputForm.price > 2000000) {
    errors.price = 'Price must be at least €10 and less than €2000000.';
    message = 'Price must be at least €10 and less than €2000000';
    validationResult = false;
  }

  if (typeof inputForm.imageUrl !== 'string' || !imageUrlPattern.test(inputForm.imageUrl)) {
    errors.imageUrl = 'Image Url must start with https:// and end with .jpg or .png.';
    message = 'Image Url must start with https:// and end with .jpg or .png.';
    validationResult = false;
  }

  return {
    isValid: validationResult,
    message,
    errors
  };
}

router.post('/create', authCheck, (req, res) => {
  const fragranceObj = req.body;
  const userId = req.userId;
  const dbAdminId=User.find({_id: userId})._conditions._id;
  // if (req.user.roles.indexOf('Admin') > -1) {
  if (userId === dbAdminId) {
    const validationResult = validateFragranceForm(fragranceObj);

    if (!validationResult.isValid) {
      return res.status(422).json({
        isValid: false,
        errors: validationResult.errors,
        message: validationResult.message
      });
     }

    Fragrance
      .create(fragranceObj)
      .then((createdFragrance) => {
        res.status(201).json({
          isValid: true,
          message: 'Fragrance added successfully.',
          data: createdFragrance
        });
      })
      .catch((err) => {
        console.error(err);
        let message = 'Something went wrong. Check create form.';

        if (err.code === 11000) {
          message = 'Fragrance with the given name already exists.';
        }
        return res.status(404).json({
          isValid: false,
          message: message
        });
      });
  } else {
    return res.status(401).json({
      isValid: false,
      message: 'You are not an Admin.'
    });
  }
});

router.put('/edit/:id', authCheck, (req, res) => {
  const userId = req.userId;
  const dbAdminId=User.find({_id: userId})._conditions._id;
  // if (req.user.roles.indexOf('Admin') > -1) {
  if (userId === dbAdminId) {
    const fragranceId = req.params.id;
    const {
      name,
      fragranceType,
      baseNotes,
      middleNotes,
      topNotes,
      sex,
      fragranceCategory,
      description,
      bottleSize,
      price,
      imageUrl
    } = req.body;

    const validationResult = validateFragranceForm(req.body);

    if (!validationResult.isValid) {
      return res.status(422).json({
        isValid: false,
        errors: validationResult.errors,
        message: validationResult.errors
      });
    }

    // req.body.baseNotes = req.body.baseNotes.split(',').filter(i => i !== '');
    // req.body.middleNotes = req.body.middleNotes.split(',').filter(i => i !== '');
    // req.body.topNotes = req.body.topNotes.split(',').filter(i => i !== '');

    Fragrance
      .findById(fragranceId)
      .then(oldFragrance => {
        oldFragrance.name = name;
        oldFragrance.fragranceType = fragranceType;
        oldFragrance.baseNotes = baseNotes;
        oldFragrance.middleNotes = middleNotes;
        oldFragrance.topNotes = topNotes;
        oldFragrance.sex = sex;
        oldFragrance.fragranceCategory = fragranceCategory;
        oldFragrance.description = description;
        oldFragrance.bottleSize = bottleSize;
        oldFragrance.price = price;
        oldFragrance.imageUrl = imageUrl;

        oldFragrance
          .save()
          .then(editedFragrance => {
            res.status(200).json({
              isValid: true,
              message: 'Fragrance edited successfully.',
              data: editedFragrance
            });
          })
          .catch((err) => {
            console.error(err);
            let message = 'Something went wrong.';

            if (err.code === 11000) {
              message = 'Fragrance with the given name already exists.';
            }

            return res.status(404).json({
              isValid: false,
              message: message
            });
          });
      })
      .catch((err) => {
        console.error(err);
        return res.status(400).json({
          isValid: false,
          message: 'Something went wrong.'
        });
      });
  } else {
    return res.status(401).json({
      isValid: false,
      message: 'Invalid credentials.'
    });
  }
});

router.delete('/delete/:id', authCheck, (req, res) => {
  const id = req.params.id;
  const userId = req.userId;
  const dbAdminId=User.find({_id: userId})._conditions._id;
  // if (req.user.roles.indexOf('Admin') > -1) {
  if (userId === dbAdminId) {
    Fragrance
      .findByIdAndDelete(id)
      .then(() => {
        return res.status(200).json({
          message: 'Fragrance deleted successfully.',
          isValid: true
        });
      })
      .catch(() => {
        return res.status(404).json({
          message: 'Fragrance does not exist.',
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

router.get('/all', (req, res) => {
  Fragrance
    .find()
    .then(fragrances => {
      res.status(200).json(fragrances);
    });
});

router.post('/comment/:id', authCheck, (req, res) => {
  const id = req.params.id;
  const comment = req.body.comment;
  const username = req.user.username;

  if (comment.length < 10) {
    return res.status(400).json({
      message: 'Comment must be at least 10 characters in length.',
      isValid: false
    });
  }

  Fragrance
    .findById(id)
    .then(fragrance => {
      if (!fragrance) {
        return res.status(404).json({
          message: 'Fragrance not found.',
          isValid: false
        });
      }

      let commentObj = {
        comment,
        author: username
      };

      let comments = fragrance.comments;

      comments.push(commentObj);
      fragrance.comments = comments;

      fragrance
        .save()
        .then((fragranceComment) => {
          res.status(201).json({
            message: 'Comment added successfully.',
            isValid: true,
            data: fragranceComment
          });
        })
        .catch((err) => {
          console.log(err);
          return res.status(400).json({
            message: 'Something went wrong.',
            isValid: false
          });
        });
    })
    .catch((err) => {
      console.log(err)
      return res.status(400).json({
        message: 'Something went wrong.',
        isValid: false
      });
    });
});

router.post('/like/:id', authCheck, (req, res) => {
  const id = req.params.id;
  const username = req.user.username;

  Fragrance
    .findById(id)
    .then(fragrance => {
      if (!fragrance) {
        return res.status(404).json({
          message: 'Fragrance not found.',
          isValid: false
        })
      }

      let likes = fragrance.likes;

      if (!likes.includes(username)) {
        likes.push(username);
      }

      fragrance.likes = likes;

      fragrance
        .save()
        .then((likedFragrance) => {
          res.status(201).json({
            message: 'Fragrance liked successfully.',
            isValid: true,
            data: likedFragrance
          })
        })
        .catch((err) => {
          console.log(err);
          return res.status(400).json({
            message: 'Something went wrong.',
            isValid: false
          });
        });
    })
    .catch((err) => {
      console.log(err);
      return res.status(400).json({
        message: 'Something went wrong.',
        isValid: false,
      });
    });
});

router.post('/unlike/:id', authCheck, (req, res) => {
  const id = req.params.id;
  const username = req.user.username;

  Fragrance
    .findById(id)
    .then(fragrance => {
      if (!fragrance) {
        return res.status(404).json({
          message: 'Fragrance not found.',
          isValid: false
        });
      }

      let likes = fragrance.likes;

      if (likes.includes(username)) {
        const index = likes.indexOf(username);

        likes.splice(index, 1);
      }

      fragrance.likes = likes;

      fragrance
        .save()
        .then((likedFragrance) => {
          res.status(201).json({
            message: 'Fragrance unliked successfully.',
            isValid: true,
            data: likedFragrance
          });
        })
        .catch((err) => {
          console.log(err);
          return res.status(400).json({
            message: 'Something went wrong.',
            isValid: false,
          });
        });
    })
    .catch((err) => {
      console.log(err);
      return res.status(400).json({
        message: 'Something went wrong.',
        isValid: false,
      });
    });
});

router.get('/details/:id', (req, res) => {
  const fragranceId = req.params.id;

  Fragrance
    .findById(fragranceId)
    .then(fragrance => {
      if (!fragrance) {
        return res.status(404).json({
          message: 'Fragrance not found.',
          isValid: false
        });
      }

      res.status(200).json({
        isValid: true,
        message: 'Fragrance details found successfully.',
        fragrance
      });
    });
});

module.exports = router;