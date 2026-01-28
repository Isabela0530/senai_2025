const db = require("../data/conection");

const jsonwebtoken = require("jsonwebtoken");
const crypto = require('node:crypto');

const listarPacientes = async (req, res) => {
    const lista = await db.query("SELECT * FROM pacientes");
    res.json(lista[0]).end();
}

const buscarPacientes = async (req, res) => {
    const idPaciente = req.params.id;
    const Paciente = await db.query("SELECT * FROM pacientes WHERE id = " + idPaciente);
    res.json(paciente[0][0]).end();
}

const cadastrarUsuario = async (req, res) => {
    const {email, nome, senha, cargo} = req.body;

    //Cria uma hash MD5 em Hexadecimal
const novasenha = crypto.createHash("md5").update(senha).digest("hex").toString();

const novousuario = await db.query("INSERT INTO usuario VALUES (DEFAULT, ?, ?, ?, ?);", [nome, email, novasenha, cargo]);

    res.send({
        id: novousuario[0].insertId,
        nome: nome,
        email: email,
        cargo: cargo
    }).end();
    
};


const excluiPaciente = async (req,res) => {
    const idPaciente = req.params.id;

    try{
        const delPac = await db.query("DELETE FROM pacientes WHERE id = ?", [idPaciente]);
        
        const info = {msg:""};

        if(delPac[0].affectedRows == 1) {
            info.msg = "Excluido com Sucesso";
        }
        else if(delpac[0].affectedRows == 0) {
            info.msg = "Paciente não encontrado"
        }

        res.status(200).json(info).end();

    }catch(error){
        const info = {msg:""};

        if(error.errno === 1451){
            info.msg = "Paciente com Locação";
        }

        res.status(500).json(info).end();
        
    }
};

const atualizaPaciente = async (req, res) => {
    const {id, nome, email} = req.body;

    try{
    const atualiza = db.query("UPDATE FROM pacientes SET nome = ?, email = ? WHERE id = ?", [nome, email, id]);

    const info = {msg:""};

    if(atualiza[0].affectedRows === 0) {
        info.msg = "Nenhum paciente encontrado";
    }
    else if(atualiza[0].affectedRows ===1){
        info.msg = "Paciente atualizado com sucesso";
    }

    res.status(200).json(info).end();

    }catch(error){
        console.log(error);

        res.status(500).end();
    }
}

module.exports = {
    listarPacientes,
    buscarPacientes,
    cadastrarUsuario,
    excluiPaciente,
    atualizaPaciente
}