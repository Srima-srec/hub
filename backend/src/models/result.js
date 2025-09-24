import { DataTypes } from "sequelize";

export function defineResult(sequelize) {
	return sequelize.define(
		"Result",
		{
			id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
			competitionId: { type: DataTypes.INTEGER, allowNull: false },
			winnerTeamId: { type: DataTypes.INTEGER, allowNull: false },
			runnerUpTeamId: { type: DataTypes.INTEGER, allowNull: false },
			rankings: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
		},
		{ tableName: "results" }
	);
}


