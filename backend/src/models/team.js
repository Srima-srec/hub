import { DataTypes } from "sequelize";

export function defineTeam(sequelize) {
	return sequelize.define(
		"Team",
		{
			id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
			teamName: { type: DataTypes.STRING, allowNull: false },
			competitionId: { type: DataTypes.INTEGER, allowNull: false },
			memberIds: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
		},
		{ tableName: "teams" }
	);
}


