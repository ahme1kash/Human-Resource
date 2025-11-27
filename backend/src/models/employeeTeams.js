// EmployeeTeam.js
const { DataTypes, Sequelize } = require("sequelize");

const employeeTeamSchema = (sequelize) => {
  const EmployeeTeam = sequelize.define(
    "EmployeeTeam",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      assigned_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      employee_id: { type: DataTypes.INTEGER, allowNull: false },
      team_id: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      timestamps: false, //no created_at and updated_at
    },
  );

  return EmployeeTeam;
};

module.exports = employeeTeamSchema;
