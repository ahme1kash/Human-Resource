const { DataTypes } = require("sequelize");

const userSchema = (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      organisation_id: { type: DataTypes.INTEGER, allowNull: false },
      admin_name: { type: DataTypes.STRING(255), allowNull: false },
      email: { type: DataTypes.STRING(255), allowNull: false },
      password: { type: DataTypes.STRING(255), allowNull: false },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "Users",
      freezeTableName: true,
      timestamps: false, 
    },
  );
  return User;
};

module.exports = userSchema;
