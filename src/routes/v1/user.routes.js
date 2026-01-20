const express = require("express");
const {StatusCodes} = require("http-status-codes")

const router = express.Router();


router.get("/", (req, res) => {
    res.status(StatusCodes.OK).json({
        message: "Api Alive",
    })
})

module.exports = router;
