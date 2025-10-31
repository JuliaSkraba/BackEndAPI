const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Perfil = sequelize.define("perfil", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  idade: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  dataNascimento: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  cpf: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  imagem: {
    type: DataTypes.STRING,
    allowNull: true,
  }}, {
 tableName: "perfil",
 timestamps: false
  }
  
);

module.exports = Perfil;