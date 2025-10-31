const express = require("express");
const router = express.Router();
const perfilController = require("../controllers/perfilController");

router.get("/perfil", perfilController.getAll);
//router.post("/perfils", perfilController.create);
//router.put("/perfils/:id", perfilController.update);
//router.delete("/perfils/:id", perfilController.remove);

module.exports = router;