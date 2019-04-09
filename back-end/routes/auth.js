const express = require('express');
const passport = require('passport');
const validator = require('validator');
const router = new express.Router();

const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/g;
const emailPattern = /^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/;
const usernamePattern = /^[a-zA-Z\d]+([_.\-]?[a-zA-Z\d])*$/;

function validateSignUpForm(inputForm) {
  const errors = {};
  let isValid = true;
  let message = '';

  if (typeof inputForm.username !== 'string' || inputForm.username.trim().length < 2 || inputForm.username.trim().length > 17 || !usernamePattern.test(inputForm.username)) {
    errors.username = 'Invalid username.';
    message = 'Invalid username.';
    isValid = false;
  }

  if (typeof inputForm.email !== 'string' || !validator.isEmail(inputForm.email) || !emailPattern.test(inputForm.email)) {
    errors.email = 'Invalid mail.';
    message = 'Invalid mail.';
    isValid = false;
  }

  if (typeof inputForm.password !== 'string' || !passwordPattern.test(inputForm.password)) {
    errors.password = 'Invalid password.';
    message = 'Invalid password.';
    isValid = false;
  }

  if (inputForm.password !== inputForm.confirmPassword) {
    errors.confirmPassword = 'Passwords must match.';
    message = 'Passwords must match.';
    isValid = false;
  }

  return {
    isValid,
    errors,
    message
  };
}

function validateLoginForm(inputForm) {
  const errors = {};
  let isValid = true;
  let message = '';

  if (typeof inputForm.username !== 'string' || inputForm.username.trim().length < 2 || inputForm.username.trim().length > 17 || !usernamePattern.test(inputForm.username)) {
    errors.username = 'Invalid username.';
    isValid = false;
  }

  if (typeof inputForm.password !== 'string' || inputForm.password.length < 8 || inputForm.password.length > 16) {
    errors.password = 'Invalid password.';
    isValid = false;
  }

  if (!isValid) {
    message = 'Incorrect username or password.';
  }

  return {
    isValid,
    errors,
    message
  };
}

router.post('/signup', (req, res, next) => {
  const validationResult = validateSignUpForm(req.body);

  if (!validationResult.isValid) {
    return res.status(401).json({
      isValid: false,
      message: validationResult.message,
      errors: validationResult.errors
    });
  }

  return passport.authenticate('local-signup', (err) => {
    if (err) {
      return res.status(401).json({
        isValid: false,
        message: 'Email or username already exist.',
        errors: err
      });
    }

    return res.status(201).json({
      isValid: true,
      message: 'Successfully signed up.'
    });
  })(req, res, next);
});

router.post('/login', (req, res, next) => {
  const validationResult = validateLoginForm(req.body);

  if (!validationResult.isValid) {
    return res.status(401).json({
      isValid: false,
      message: validationResult.message,
      errors: validationResult.errors
    });
  }

  return passport.authenticate('local-login', (err, token, userData) => {
    if (err) {
      if (err.name === 'IncorrectCredentialsError') {
        return res.status(401).json({
          isValid: false,
          message: 'Invalid username or password.',
          errors: 'Invalid username or password.'
        });
      }

      return res.status(401).json({
        isValid: false,
        message: 'Could not process the form.'
      });
    }

    return res.json({
      isValid: true,
      message: 'Successfully signed in.',
      token,
      user: userData
    });
  })(req, res, next);
});

module.exports = router;