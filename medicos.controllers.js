const db = require('../data/connection');

const cadastrarMedico = async (req, res) => {
    const { especialidade } = req.body;
    const id_usuario = req.user.id; 

    try {
        const [existente] = await db.query(
            "SELECT * FROM medicos WHERE id_usuario = ?",
            [id_usuario]
        );

        if (existente.length > 0) {
            return res.status(400).json({ message: "Usuário já cadastrado como médico" });
        }


        const [resultado] = await db.query(
            "INSERT INTO medicos (id_usuario, especialidade) VALUES (?, ?)",
            [id_usuario, especialidade]
        );

        const novoMedico = {
            id_medico: resultado.insertId,
            id_usuario,
            especialidade
        };

        return res.status(201).json(novoMedico);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao cadastrar médico", error: error.message });
    }
};


const listarMedicos = async (req, res) => {
    try {
        const [medicos] = await db.query(
            `SELECT m.id_medico, u.nome, u.email, u.tipo, m.especialidade
             FROM medicos m
             JOIN usuarios u ON m.id_usuario = u.id_usuario`
        );

        return res.json(medicos);
    } catch (error) {
        return res.status(500).json({ message: "Erro ao listar médicos", error: error.message });
    }
};


const buscarMedicoPorId = async (req, res) => {
    const { id } = req.params;

    try {
        const [medico] = await db.query(
            `SELECT m.id_medico, u.nome, u.email, u.tipo, m.especialidade
             FROM medicos m
             JOIN usuarios u ON m.id_usuario = u.id_usuario
             WHERE m.id_medico = ?`,
            [id]
        );

        if (medico.length === 0) {
            return res.status(404).json({ message: "Médico não encontrado" });
        }

        return res.json(medico[0]);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao buscar médico", error: error.message });
    }
};


const atualizarMedico = async (req, res) => {
    const { id } = req.params;
    const { especialidade } = req.body;

    try {
        const [resultado] = await db.query(
            "UPDATE medicos SET especialidade = ? WHERE id_medico = ?",
            [especialidade, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Médico não encontrado" });
        }

        return res.json({ message: "Especialidade atualizada com sucesso" });

    } catch (error) {
        return res.status(500).json({ message: "Erro ao atualizar médico", error: error.message });
    }
};

module.exports = {
    cadastrarMedico,
    listarMedicos,
    buscarMedicoPorId,
    atualizarMedico
};
