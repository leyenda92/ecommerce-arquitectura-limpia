class OrderApplicationService {
  constructor(placeOrderUseCase) {
    this.placeOrderUseCase = placeOrderUseCase;
  }

  async placeOrder(orderData) {
    return this.placeOrderUseCase.execute(orderData);
  }
}

module.exports = OrderApplicationService;
