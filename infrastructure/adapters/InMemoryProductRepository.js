class InMemoryProductRepository {
  constructor() {
    this.products = new Map();
  }

  save(product) {
    this.products.set(product.id, product);
    return product;
  }

  findById(id) {
    return this.products.get(id);
  }
}

module.exports = InMemoryProductRepository;
