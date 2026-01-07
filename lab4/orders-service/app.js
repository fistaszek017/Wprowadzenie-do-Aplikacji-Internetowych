const express = require("express");
const app = express();

const sequelize = require("./models");
const Order = require("./models/order");

app.use(express.json());

const PORT = 3002;

app.get("/", (req, res) => {
  res.send("Serwis działa!");
});


app.post("/api/orders", async (req, res) => {
  const { bookId, quantity } = req.body;

  if (!bookId || !quantity) {
    return res.status(400).json({ error: "bookId i quantity są wymagane" });
  }

  const order = await Order.create({ bookId, quantity });
  res.json({ id: order.id });
});

app.get("/api/orders", async (req, res) => {
  const orders = await Order.findAll();
  res.json(orders);
});

app.get("/api/orders/:orderId", async (req, res) => {
  const { orderId } = req.params;

  const order = await Order.findByPk(orderId);

  if (!order) {
    return res.status(404).json({ error: "Nie znaleziono zamówienia" });
  }

  res.json(order);
});

app.delete("/api/orders/:orderId", async (req, res) => {
  const { orderId } = req.params;

  const deleted = await Order.destroy({ where: { id: orderId } });

  if (deleted === 0) {
    return res.status(404).json({ error: "Nie znaleziono zamówienia" });
  }

  res.json({ deleted });
});

app.patch("/api/orders/:orderId", async (req, res) => {
  const { orderId } = req.params;
  const updates = req.body;

  const order = await Order.findByPk(orderId);

  if (!order) {
    return res.status(404).json({ error: "Nie znaleziono zamówienia" });
  }

  await order.update(updates);

  res.json(order);
});




sequelize.sync();

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
