require("dotenv").config();
const {connectDB} = require("./config/db");
const { startServer } = require("./server")

(async() => {
    await connectDB();
    startServer(process.env.PORT || 3000)
})();