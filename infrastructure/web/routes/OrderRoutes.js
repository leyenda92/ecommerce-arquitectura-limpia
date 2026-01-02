const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Endpoint de ordenes activo');
});

module.exports = (orderController) => {
  router.post('/', orderController.placeOrder.bind(orderController));
  router.get('/:id', orderController.getOrder.bind(orderController));

  return router;
};