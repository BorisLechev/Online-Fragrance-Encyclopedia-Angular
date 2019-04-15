const authRoutes = require('../routes/auth');
const fragranceRoutes = require('../routes/fragrance');
const statsRoutes = require('../routes/stats');
const reviewRoutes = require('../routes/review');

module.exports = (app) => {
  app.use('/auth', authRoutes);
  app.use('/fragrance', fragranceRoutes);
  app.use('/stats', statsRoutes);
  app.use('/review', reviewRoutes);
};