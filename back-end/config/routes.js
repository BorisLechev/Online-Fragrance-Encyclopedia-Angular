const authRoutes = require('../routes/auth');
const fragranceRoutes = require('../routes/fragrance');
const statsRoutes = require('../routes/stats');
const reviewRoutes = require('../routes/review');
const orderRoutes = require('../routes/order');

module.exports = (app) => {
  app.use('/auth', authRoutes);
  app.use('/fragrance', fragranceRoutes);
  app.use('/stats', statsRoutes);
  app.use('/review', reviewRoutes);
  app.use('/order', orderRoutes);
};