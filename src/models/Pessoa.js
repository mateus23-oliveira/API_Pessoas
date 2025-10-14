const mongoose = require('mongoose');

const pessoaSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 120,
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase:true,
            unique: true,
            match: [/^\S+@\S+\.\S+$/, "Email invalido"],
        }
    },
    {
        timestamps: true,
    }           
);

module.exports = mongoose.model('Pessoa', pessoaSchema);