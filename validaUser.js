const validaAdmin = (req, res, next) => {
  const usuario = req.user;

  if (!usuario) {
    return res.status(401).json({ msg: "Usuário não autenticado" });
  }

  if (usuario.cargo.toLowerCase() === "admin") {
    next();
  } else {
    res.status(403).json({ msg: "Usuário sem permissão" });
  }
};

const validaAdmin_Atend = (req, res, next) => {
  const usuario = req.user;

  if (!usuario) {
    return res.status(401).json({ msg: "Usuário não autenticado" });
  }

  const cargo = usuario.cargo.toLowerCase();
  if (cargo === "admin" || cargo === "atendente") {
    next();
  } else {
    res.status(403).json({ msg: "Usuário sem permissão" });
  }
};

const validaMed = (req, res, next) => {
  const usuario = req.user;

  if (!usuario) {
    return res.status(401).json({ msg: "Usuário não autenticado" });
  }

  if (usuario.cargo.toLowerCase() === "medico") {
    next();
  } else {
    res.status(403).json({ msg: "Usuário sem permissão" });
  }
};

module.exports = {
  validaAdmin,
  validaAdmin_Atend,
  validaMed
};
