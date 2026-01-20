const express = require("express");
const {StatusCodes} = require("http-status-codes");
const { InfoController } = require("../../controllers");

const router = express.Router();


router.get("/", InfoController.info)


module.exports = router;