import { DataTypes } from "sequelize";

export function defineStudent(sequelize) {
	return sequelize.define(
		"Student",
		{
			id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
			name: { type: DataTypes.STRING, allowNull: false },
			rollNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
			department: { type: DataTypes.STRING, allowNull: false },
			email: { type: DataTypes.STRING, allowNull: false, unique: true },
			year: { type: DataTypes.INTEGER, allowNull: false },
			userId: { type: DataTypes.INTEGER, allowNull: true },
		},
		{ tableName: "students" }
	);
}


