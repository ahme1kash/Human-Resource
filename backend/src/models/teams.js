const { DataTypes } = require('sequelize');

const teamSchema = (sequelize) =>{
    const Team = sequelize.define('Team', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        organisation_id: { type: DataTypes.INTEGER, allowNull: false },

        org_name: {
            type: DataTypes.STRING(255),

            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,

        },


        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },

    });

    return Team;
}

module.exports = teamSchema;
