const db = require("../data/connection");


const agendarConsulta = async (req, res) => {
    try {
        const { id_paciente, id_medico, data_consulta, hora_consulta } = req.body;
        const hoje = new Date().toISOString().split('T')[0];
        if (data_consulta < hoje) {
            return res.status(400).json({ message: "Não é permitido agendar consultas para datas passadas." });
        }

        const [existente] = await db.query(
            "SELECT * FROM consultas WHERE id_paciente = ? AND id_medico = ? AND data_consulta = ?",
            [id_paciente, id_medico, data_consulta]
        );
        if (existente.length > 0) {
            return res.status(400).json({ message: "Consulta já agendada para esse paciente com este médico na mesma data." });
        }

        const [resultado] = await db.query(
            "INSERT INTO consultas (id_paciente, id_medico, data_consulta, hora_consulta) VALUES (?, ?, ?, ?)",
            [id_paciente, id_medico, data_consulta, hora_consulta]
        );

        const novaConsulta = {
            id_consulta: resultado.insertId,
            id_paciente,
            id_medico,
            data_consulta,
            hora_consulta,
            status: "AGENDADA"
        };

        res.status(201).json(novaConsulta);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao agendar consulta", error: error.message });
    }
};

const listarConsultas = async (req, res) => {
    try {
        const [consultas] = await db.query(
            `SELECT c.id_consulta, p.nome AS paciente, m.id_medico, u.nome AS medico, m.especialidade,
                    c.data_consulta, c.hora_consulta, c.status
             FROM consultas c
             JOIN pacientes p ON c.id_paciente = p.id_paciente
             JOIN medicos m ON c.id_medico = m.id_medico
             JOIN usuarios u ON m.id_usuario = u.id_usuario
             ORDER BY c.data_consulta, c.hora_consulta`
        );

        res.json(consultas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao listar consultas", error: error.message });
    }
};

const minhasConsultas = async (req, res) => {
    try {
        const id_usuario = req.user.id;

        
        const [medico] = await db.query("SELECT id_medico FROM medicos WHERE id_usuario = ?", [id_usuario]);
        if (medico.length === 0) {
            return res.status(404).json({ message: "Médico não encontrado." });
        }

        const id_medico = medico[0].id_medico;

        const [consultas] = await db.query(
            `SELECT c.id_consulta, p.nome AS paciente, c.data_consulta, c.hora_consulta, c.status
             FROM consultas c
             JOIN pacientes p ON c.id_paciente = p.id_paciente
             WHERE c.id_medico = ?
             ORDER BY c.data_consulta, c.hora_consulta`,
            [id_medico]
        );

        res.json(consultas);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao listar consultas do médico", error: error.message });
    }
};


const buscarConsulta = async (req, res) => {
    try {
        const { id } = req.params;
        const [consulta] = await db.query(
            `SELECT c.id_consulta, p.nome AS paciente, m.id_medico, u.nome AS medico, m.especialidade,
                    c.data_consulta, c.hora_consulta, c.status
             FROM consultas c
             JOIN pacientes p ON c.id_paciente = p.id_paciente
             JOIN medicos m ON c.id_medico = m.id_medico
             JOIN usuarios u ON m.id_usuario = u.id_usuario
             WHERE c.id_consulta = ?`,
            [id]
        );

        if (consulta.length === 0) {
            return res.status(404).json({ message: "Consulta não encontrada." });
        }

        res.json(consulta[0]);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao buscar consulta", error: error.message });
    }
};

const atualizarConsulta = async (req, res) => {
    try {
        const { id } = req.params;
        const { id_paciente, id_medico, data_consulta, hora_consulta, status } = req.body;

        const hoje = new Date().toISOString().split('T')[0];
        if (data_consulta < hoje) {
            return res.status(400).json({ message: "Data da consulta inválida." });
        }

        const [duplicada] = await db.query(
            "SELECT * FROM consultas WHERE id_paciente = ? AND id_medico = ? AND data_consulta = ? AND id_consulta != ?",
            [id_paciente, id_medico, data_consulta, id]
        );
        if (duplicada.length > 0) {
            return res.status(400).json({ message: "Já existe uma consulta para esse paciente e médico nesta data." });
        }

        const [resultado] = await db.query(
            `UPDATE consultas
             SET id_paciente = ?, id_medico = ?, data_consulta = ?, hora_consulta = ?, status = ?
             WHERE id_consulta = ?`,
            [id_paciente, id_medico, data_consulta, hora_consulta, status, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Consulta não encontrada." });
        }

        res.json({ message: "Consulta atualizada com sucesso." });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao atualizar consulta", error: error.message });
    }
};

const atualizarStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const [resultado] = await db.query(
            "UPDATE consultas SET status = ? WHERE id_consulta = ?",
            [status, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ message: "Consulta não encontrada." });
        }

        res.json({ message: "Status atualizado com sucesso." });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao atualizar status", error: error.message });
    }
};

module.exports = {
    agendarConsulta,
    listarConsultas,
    minhasConsultas,
    buscarConsulta,
    atualizarConsulta,
    atualizarStatus
};
