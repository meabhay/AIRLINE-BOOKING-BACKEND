const express = require("express");
const app = express();
const {serverConfig, logger} = require("./config");
const apiRoutes = require("./routes");


app.use("/api", apiRoutes);

app.listen(serverConfig.PORT, ()=>{
    console.log(`Server is running at PORT ${serverConfig.PORT}`);
    logger.info("Succesfully started the server", {});
})