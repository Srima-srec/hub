import { Sequelize } from "sequelize";
import { config } from "../config.js";
import { defineUser } from "./user.js";
import { defineStudent } from "./student.js";
import { defineCompetition } from "./competition.js";
import { defineTeam } from "./team.js";
import { defineResult } from "./result.js";

export const sequelize = new Sequelize({
	...config.database,
});

// Models
export const User = defineUser(sequelize);
export const Student = defineStudent(sequelize);
export const Competition = defineCompetition(sequelize);
export const Team = defineTeam(sequelize);
export const Result = defineResult(sequelize);

// Associations
// Student 1-1 User (optional, for login); we store role on User
User.hasOne(Student, { foreignKey: "userId", onDelete: "SET NULL" });
Student.belongsTo(User, { foreignKey: "userId" });

// Competition 1-N Team
Competition.hasMany(Team, { foreignKey: "competitionId", onDelete: "CASCADE" });
Team.belongsTo(Competition, { foreignKey: "competitionId" });

// Result belongs to Competition and references winner/runner teams
Competition.hasOne(Result, { foreignKey: "competitionId", onDelete: "CASCADE" });
Result.belongsTo(Competition, { foreignKey: "competitionId" });
Team.hasMany(Result, { foreignKey: "winnerTeamId", as: "Wins", constraints: false });
Team.hasMany(Result, { foreignKey: "runnerUpTeamId", as: "RunnerUps", constraints: false });
Result.belongsTo(Team, { foreignKey: "winnerTeamId", as: "WinnerTeam" });
Result.belongsTo(Team, { foreignKey: "runnerUpTeamId", as: "RunnerUpTeam" });

export async function syncDatabase() {
	await sequelize.sync();
}


