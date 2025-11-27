const { DataTypes, Sequelize } = require('sequelize');

const logSchema = (sequelize) => {
    const Log = sequelize.define('Log', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        organisation_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        action: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        meta: {
            type: DataTypes.JSONB,
            allowNull: true
        },
        timestamp: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('NOW()') // equivalent to DEFAULT now()
        }
    }, {
        timestamps: false // we already have our own timestamp column
    });

    return Log;
};

module.exports = logSchema;
