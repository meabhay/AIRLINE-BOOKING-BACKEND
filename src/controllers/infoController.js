const statusCode = require("http-status-codes");
const infoController = (req, res)=> {
    
     res.status(statusCode.OK).json({
        message: "Information shared successfully !!",
        success: true,
    })
}

module.exports = infoController;