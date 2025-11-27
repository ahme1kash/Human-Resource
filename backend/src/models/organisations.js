const { DataTypes } = require('sequelize');

const organisationSchema = (sequelize) =>{
    const Organisation = sequelize.define('Organisation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        org_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique:true
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },

    });

    return Organisation;
}

module.exports = organisationSchema;
