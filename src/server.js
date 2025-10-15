const http = require("http")
const pessoaSchema = require("./models/Pessoa");
const { resolve } = require("path");
const { channel } = require("diagnostics_channel");
const { log, error } = require("console");
const { model } = require("mongoose");
const Pessoa = require("./models/Pessoa");

const send = (res, status, data) => {
    res.writeHead(status, {
        "Content-type": "application/json; charset=utf-8"
    })
    res.end(JSON.stringify(data));

}

const getBody = (req) => 
    new Promise((resolve) => {
        let body = "";
        req.on("data", (c) => (body += c))
        req.on("end", () => {
            try{
                resolve(body? JSON.parse(body) : {})
            }catch {
                resolve(null)
            }
        })
    })

    function startServer(port = 3000){
        const server = http.createServer(async(req,res) =>{
            // POST/PESSOAS
            if (req.url === "/pessoas" && req.method === "POST"){
                const body = await getBody(req);
                if(!body) return send(res, 400, { erro: "JSON invalido"});
                const {nome, email } = body;
                if(!nome || !email)  return send(res, 400, { erro: "nome e email são obrigatorio"});
                try{
                    const p = await Pessoa.create({nome, email});
                    return send(res, 201, {id: p._id.toString(), nome : p.nome, email: p.email})
                } catch {
                    return send(res, 500, { erro: "erro ao criar"});
                }
            

            }

            // GET/PESSOAS 
            if(req.url === "/pessoas" && req.method === "GET"){
                try{
                    const pessoas = await Pessoa.find()
                    return send(res, 200, pessoas.map((p) => ({
                        id: p._id.toString(),
                        nome: p.nome,
                        email: p.email,

                    })));
                }catch{
                    return send(res, 500, { erro: "erro ao criar"});
                }
            }

            // GET/PESSOAS/id
            if(req.url.startsWith === "/pessoas/" && req.method === "GET"){
                const partes = req.url.split("/");
                const id = partes[2]

                if(!id)  return send(res, 400, { erro: "id invalido"});
                try{
                    const p = await Pessoa.findById(id)
                    if(!p) return send(res, 404, { erro: "id nao encotrado"});
                    return send(res, 200, pessoas.map((p) => ({
                        id: p._id.toString(),
                        nome: p.nome,
                        email: p.email,

                    })));
                }catch{
                    return send(res, 400, { erro: "id invalido"});
                }
            }

            //put pessoas/id (Atualizar pessoa)
            if(req.url.startsWith === "/pessoas/" && req.method === "PUT"){
                const partes = req.url.split("/");
                const id = partes[2]

                if(!id)  return send(res, 400, { erro: "id invalido"});
                const body = await getBody(req);

                if(!body) return send(res, 400, { erro: "JSON invalido!"});
                const {nome, email} = body;

                if (!nome || !email) return send(res, 400, { erro: "Nome e Email são obrigatorio"});
                try{
                    const Atualizado = await Pessoa.findByIdAndUpdate(id,
                        {nome, email},
                        {new: true, runValidators: true}
                    );
                    if(!Atualizado) return send(res, 404, { erro: "Nao encontrado"});
                    return send(res, 200, {
                        id: Atualizado._id.toString(),
                        nome: Atualizado.nome,
                        email: Atualizado.email,

                    });
                }catch{
                    return send(res, 400, { erro: "id invalido"});
                }
            }
             // Delete pessoas/id (deletando pessoa)
            if(req.url.startsWith === "/pessoas/" && req.method === "DELETE"){
                const partes = req.url.split("/");
                const id = partes[2]

                if(!id)  return send(res, 400, { erro: "id invalido"});
                try {
                    const removida = await Pessoa.findByIdAndDelete(id);
                    if(!removida) return send(res, 404, { erro: "Nao encontrado"});
                    return send(res, 200, {mensagem: "pessoa removida com susesso"})
                    
                } catch {
                    return send(res, 400, { erro: "id invalido"});
                }
            }
            
            send(res, 404, { erro: "erro ao criar"});
        })
        server.listen(port, () => console.log(`http://localhost: ${port}`))
    }

    module.exports = { startServer }