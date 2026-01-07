const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Order = sequelize.define("Order", {
  bookId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "NEW"
  }
});

module.exports = Order;
