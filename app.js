const express = require("express");
const app = express();
const perfilRoutes = require("./src/routes/perfilRoutes");
const sequelize = require("./src/config/database");
const cors = require("cors");

// Middleware
app.use(express.json());

// Routes com prefixo /api
app.use("/api", perfilRoutes);



app.use(cors());

// Test DB Connection
sequelize
  .authenticate()
  .then(() => {
    console.log("💾 Conexão com o banco estabelecida!");
    app.listen(3002, () =>
      console.log("🚀 Servidor rodando em localhost:3002/api/perfil"),
    );
  })
  .catch((err) => console.error("Erro ao conectar com o banco:", err));   