const authRoutes = require('../routes/auth');
const fragranceRoutes = require('../routes/fragrance');
const statsRoutes = require('../routes/stats');

module.exports = (app) => {
  app.use('/auth', authRoutes);
  app.use('/fragrance', fragranceRoutes);
  app.use('/stats', statsRoutes);
};