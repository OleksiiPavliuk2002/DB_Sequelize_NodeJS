const express = require('express');
const productsRouter = require('./routes/productsRouter');
const sequelize = require('./config/db');

const app = express();

app.use(express.json());

app.use('/api/v1/products', productsRouter);

sequelize.sync();

module.exports = app;