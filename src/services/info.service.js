const { StatusCodes } = require("http-status-codes")


class InfoService {

    static async info(){
        resizeBy.status(StatusCodes.OK).send("Api info alive...")
    }
}

module.exports = InfoService