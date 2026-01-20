const express = require("express");
const apiRoutes = require("./routes");
const morgan = require("morgan");
const app = express();


app.use(express.urlencoded({ extended: true}))
app.use(express.json());
app.use(morgan("dev"))

app.use('/api', apiRoutes)

module.exports = app;