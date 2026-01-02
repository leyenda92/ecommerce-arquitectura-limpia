const express = require('express');
const { createContainer } = require('./container');
const orderRoutes = require('./infrastructure/web/routes/OrderRoutes');
const Product = require('./domain/entities/Product');

async function start() {
  const app = express();
  app.use(express.json());

  const { orderController, productRepository } = await createContainer();

  // 🔹 Ruta raíz
  app.get('/', (req, res) => {
    res.send('API E-commerce funcionando');
  });

  // Datos de prueba
  productRepository.save(new Product('1', 'Laptop', 1000, 'tech'));
  productRepository.save(new Product('2', 'Mouse', 50, 'tech'));

  app.use('/orders', orderRoutes(orderController));

  app.listen(3000, () => {
    console.log('Servidor iniciado en http://localhost:3000');
  });
}

start();
