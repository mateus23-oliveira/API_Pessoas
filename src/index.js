require("dotenv").config();
const {connectDB} = require("./config/db");
const { startServer } = require("./server")


console.log(startServer);


(async() => {
    await connectDB();
    startServer(process.env.PORT || 3000)
})();