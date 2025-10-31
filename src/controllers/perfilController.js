const { Perfil } = require("../models");

// GET all tasks
exports.getAll = async (req, res) => {
 
    const perfil = await Perfil.findAll();
        res.json(perfil[0]);
  
};