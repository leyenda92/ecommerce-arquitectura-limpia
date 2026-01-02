class Order {
  constructor(id, customerId, products, total, transactionId) {
    this.id = id;
    this.customerId = customerId;
    this.products = products;
    this.total = total;
    this.transactionId = transactionId;
    this.createdAt = new Date();
  }
}

module.exports = Order;
