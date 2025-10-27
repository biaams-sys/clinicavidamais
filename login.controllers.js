const db = require("../data/connection");
const jsonwebtoken = require("jsonwebtoken");
const crypto = require('node:crypto');



const Login = async (req, res) => {
    const { email, senha } = req.body;
    
    try {
        const senhahash = crypto.createHash('md5').update(senha).digest('hex');

        
        const [usuario] = await db.query(
            "SELECT * FROM usuarios WHERE email = ? AND senha = ?", 
            [email, senhahash]
        );

        
        if (usuario.length === 0) {
            return res.status(401).json({ message: 'E-mail ou senha incorretos!' });
        }
        const token = jsonwebtoken.sign(
            {
                id: usuario[0].id_usuario, 
                nome: usuario[0].nome,
                tipo: usuario[0].tipo
            },
            process.env.SECRET_JWT,
            { expiresIn: "60m" }
        );

        return res.status(200).json({ token });
    } catch (err) {
        return res.status(500).json({ message: "Erro no login", error: err.message });
    }
};

module.exports = { Login };


const cadastrarUsuario = async (req, res) => {
    const { nome, email, senha, tipo } = req.body;

    try {
        const [usuarioExistente] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
        if(usuarioExistente.length > 0) {
            return res.status(400).json({ message: "E-mail já cadastrado" });
        }

        const senhahash = crypto.createHash('md5').update(senha).digest('hex');

        const [resultado] = await db.query(
            "INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)",
            [nome, email, senhahash, tipo]);

        const novoUsuario = { 
            id_usuario: resultado.insertId, 
            nome: nome,
            email: email,
            senha: senhahash,
            tipo: tipo
        };
        
        return res.status(201).json(novoUsuario);
    } catch (error) {
        return res.status(500).json({ message: "Erro ao cadastrar usuário", error: error.message });
    }
};


const listarUsuarios = async (req, res) => {
    try {
        const [lista] = await db.query("SELECT id, nome, email, tipo FROM usuarios");
        return res.json(lista);
    } catch (error) {
        return res.status(500).json({ message: "Erro ao listar usuários", error: error.message });
    }
};

module.exports = {
    Login,
    cadastrarUsuario,
    listarUsuarios
};
