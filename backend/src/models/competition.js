import { DataTypes } from "sequelize";

export function defineCompetition(sequelize) {
	return sequelize.define(
		"Competition",
		{
			id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
			name: { type: DataTypes.STRING, allowNull: false },
			description: { type: DataTypes.TEXT, allowNull: false },
			date: { type: DataTypes.DATE, allowNull: false },
			venue: { type: DataTypes.STRING, allowNull: false },
			organizer: { type: DataTypes.STRING, allowNull: false },
		},
		{ tableName: "competitions" }
	);
}


