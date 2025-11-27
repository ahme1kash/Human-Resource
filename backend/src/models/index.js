const sequelize  = require("../../db");
const employeeSchema = require("./employees");
const teamsSchema = require("./teams");
const employeeTeamSchema = require("./employeeTeams");
const organisationSchema = require("./organisations");
const userSchema = require("./users");

const Organisation = organisationSchema(sequelize);
const User = userSchema(sequelize);
const Team = teamsSchema(sequelize);
const Employee = employeeSchema(sequelize);
const EmployeeTeam = employeeTeamSchema(sequelize);

Organisation.hasMany(User, { foreignKey: "organisation_id" });
User.belongsTo(Organisation, { foreignKey: "organisation_id" });
Organisation.hasMany(Employee, { foreignKey: "organisation_id" });
Employee.belongsTo(Organisation, { foreignKey: "organisation_id" });

Organisation.hasMany(Team, { foreignKey: "organisation_id" });
Team.belongsTo(Organisation, { foreignKey: "organisation_id" });

Employee.belongsToMany(Team, {
  through: EmployeeTeam,
  foreignKey: "employee_id",
});
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: "team_id" });

module.exports = {
  sequelize,
  Employee,
  Team,
  EmployeeTeam,
  Organisation,
  User,
};
