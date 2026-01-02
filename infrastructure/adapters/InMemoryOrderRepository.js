class InMemoryOrderRepository {
  constructor() {
    this.orders = new Map();
  }

  save(order) {
    this.orders.set(order.id, order);
    return order;
  }

  findById(id) {
    return this.orders.get(id);
  }
}

module.exports = InMemoryOrderRepository;
