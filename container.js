const OrderController = require('./infrastructure/controllers/OrderController');
const OrderApplicationService = require('./application/services/OrderApplicationService');
const PlaceOrder = require('./domain/usecases/PlaceOrder');

const InMemoryProductRepository = require('./infrastructure/adapters/InMemoryProductRepository');
const InMemoryOrderRepository = require('./infrastructure/adapters/InMemoryOrderRepository');
const UUIDGenerator = require('./shared/utils/UUIDGenerator');

function createContainer() {
  // Repositorio
  const productRepository = new InMemoryProductRepository();
  const orderRepository = new InMemoryOrderRepository();

  // Utils
  const idGenerator = new UUIDGenerator();

  // External services mock
  const paymentService = {
    processPayment: async (amount) => ({
      transactionId: Date.now().toString()
    })
  };

  // Use case
  const placeOrder = new PlaceOrder(
    orderRepository,
    productRepository,
    paymentService,
    idGenerator
  );

  // Application
  const orderAppService = new OrderApplicationService(placeOrder);

  // Controller
  const orderController = new OrderController(orderAppService);

  return { orderController, productRepository };
}

module.exports = { createContainer };
