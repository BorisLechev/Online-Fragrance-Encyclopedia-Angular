const express = require('express');
const passport = require('passport');
const validator = require('validator');
const router = new express.Router();

const passwordPattern = /^.*(?=.{8,})(?=.*[a-zA-Z\W_])(?=.*\d).*$/g;

function validateSignUpForm(inputForm) {
  const errors = {};
  let isValid = true;
  let message = '';

  if (typeof inputForm.username !== 'string' || inputForm.username.trim().length < 5) {
    errors.username = 'Username must be at least 5 characters in length.';
    message = 'Username must be at least 5 characters in length.';
    isValid = false;
  }

  if (typeof inputForm.email !== 'string' || !validator.isEmail(inputForm.email)) {
    errors.email = 'Invalid mail.';
    message = 'Invalid mail.';
    isValid = false;
  }

  if (typeof inputForm.password !== 'string' || inputForm.password.trim().length < 8 || !passwordPattern.test(inputForm.password)) {
    errors.password = 'Password must contain both latin letters and digits at least 8 characters in length.';
    message = 'Password must contain both latin letters and digits at least 8 characters in length.';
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

  if (typeof inputForm.username !== 'string' || inputForm.username.trim().length < 5) {
    errors.username = 'Username must be at least 5 characters in length.';
    isValid = false;
  }

  if (!inputForm || typeof inputForm.password !== 'string' || inputForm.password.trim().length < 8) {
    errors.password = 'Password must be at least 8 characters in length.';
    isValid = false;
  }

  if (!isValid) {
    message = 'Sign in form has errors.';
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