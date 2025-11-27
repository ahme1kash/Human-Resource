const dotenv = require("dotenv")
dotenv.config()
const { Sequelize } = require('sequelize');

const database = process.env.DB_NAME;
const username = process.env.DB_USER;
const password = process.env.DB_PASSWORD;
const host = process.env.DB_HOST;
console.log("Schema info",database,username,password,host)

const sequelize = new Sequelize(database, username, password, {
    host: host,
    dialect: 'postgres',
});

module.exports = sequelize
