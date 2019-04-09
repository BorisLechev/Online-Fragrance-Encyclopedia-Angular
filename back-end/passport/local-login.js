const jwt = require('jsonwebtoken');
const PassportLocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');

module.exports = new PassportLocalStrategy({
  usernameField: 'username',
  passwordField: 'password',
  session: false,
  passReqToCallback: true
}, (req, username, password, done) => {
  const userToLogin = {
    username: username.trim(),
    password: password.trim()
  };

  User
    .findOne({
      username: userToLogin.username
    })
    .then(user => {
      if (!user || !user.authenticate(userToLogin.password)) {
        const error = new Error('Incorrect username or password.');
        error.name = 'IncorrectCredentialsError';
        return done(error);
      }

      const inputForm = {
        sub: user.id
      };

      // const token = jwt.sign(inputForm, 'somesupersecret');
      const token = jwt.sign({
        username: user.username,
        userId: user._id.toString(),
        isAdmin: user._id.toString() === '5caa239c3e91ba24ecc2f282'
      }, 'somesupersecret', {
        expiresIn: 60 * 20
      }); 

      const data = {
        username: user.username
      };

      if (user.roles) {
        data.roles = user.roles;
      }

      return done(null, token, data);
    });
});