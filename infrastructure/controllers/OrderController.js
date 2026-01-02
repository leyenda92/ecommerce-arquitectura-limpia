class OrderController {
  constructor(orderAppService) {
    this.orderAppService = orderAppService;
  }

  async placeOrder(req, res) {
    try {
      const order = await this.orderAppService.placeOrder(req.body);
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getOrder(req, res) {
    res.status(501).json({ message: 'Not implemented' });
  }
}

module.exports = OrderController;
