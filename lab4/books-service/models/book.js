const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Book = sequelize.define("Book", {
  title: DataTypes.STRING,
  author: DataTypes.STRING,
  year: DataTypes.INTEGER
});

module.exports = Book;
