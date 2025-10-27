const db = require("../data/connection");


const cadastrarPaciente = async (req, res) => {
    try {
        const { nome, data_nascimento, telefone, endereco } = req.body;

        const [resultado] = await db.query(
            "INSERT INTO pacientes (nome, data_nascimento, telefone, endereco) VALUES (?, ?, ?, ?)",
            [nome, data_nascimento, telefone, endereco]
        );

        const novoPaciente = {
            id_paciente: resultado.insertId,
            nome,
            data_nascimento,
            telefone,
            endereco
        };

        res.status(201).json(novoPaciente);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao cadastrar paciente", error: error.message });
    }
};

const listarPacientes = async (req, res) => {
    try {
        const [pacientes] = await db.query(
            "SELECT * FROM pacientes ORDER BY nome"
        );
        res.json(pacientes);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao listar pacientes", error: error.message });
    }
};

const buscarPacientePorId = async (req, res) => {
    try {
        const { id } = req.params;

        const [paciente] = await db.query(
            "SELECT * FROM pacientes WHERE id_paciente = ?",
            [id]
        );

        if (paciente.length === 0) {
            return res.status(404).json({ message: "Paciente não encontrado" });
        }

        res.json(paciente[0]);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao buscar paciente", error: error.message });
    }
};

const atualizarPaciente = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, data_nascimento, telefone, endereco } = req.body;

        const [resultado] = await db.query(
            "UPDATE pacientes SET nome = ?, data_nascimento = ?, telefone = ?, endereco = ? WHERE id_paciente = ?",
            [nome, data_nascimento, telefone, endereco, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Paciente não encontrado" });
        }

        res.json({ message: "Paciente atualizado com sucesso" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao atualizar paciente", error: error.message });
    }
};

const deletarPaciente = async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await db.query(
            "DELETE FROM pacientes WHERE id_paciente = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Paciente não encontrado" });
        }

        res.json({ message: "Paciente deletado com sucesso" });

    } catch (error) {
        console.log(error);

        let msg = "Erro ao deletar paciente";
        if (error.errno === 1451) {
            msg = "Paciente possui consultas registradas e não pode ser deletado";
        }

        res.status(500).json({ message: msg, error: error.message });
    }
};

module.exports = {
    cadastrarPaciente,
    listarPacientes,
    buscarPacientePorId,
    atualizarPaciente,
    deletarPaciente
};
