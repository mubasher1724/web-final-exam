const ordersRouter = require('./routes/orders');
const adminOrdersRouter = require('./routes/adminOrders');

// Register lab-final-b routes with the main Express app
module.exports = function registerLabFinalBRoutes(app) {
  app.use(ordersRouter);
  app.use(adminOrdersRouter);
};
