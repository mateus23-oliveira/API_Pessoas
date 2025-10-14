const mongoose = require("mongoose")

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 8000,
        });
        console.log("conectado");
        
    }catch(err){
        console.log("erro ao conectar no MongoDB", err.menssage);
        process.exit(1)
    }
}

module.exports = {connectDB};