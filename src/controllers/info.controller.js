const { StatusCodes } = require("http-status-codes");

class InfoController {

    static async info(req, res) {
            res.status(StatusCodes.OK).json({
                message: "Api Alive",
            })
    }
}


module.exports = InfoController;