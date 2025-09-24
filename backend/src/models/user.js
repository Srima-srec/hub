import { DataTypes } from "sequelize";

export function defineUser(sequelize) {
	return sequelize.define(
		"User",
		{
			id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
			email: { type: DataTypes.STRING, unique: true, allowNull: false },
			passwordHash: { type: DataTypes.STRING, allowNull: false },
			role: { type: DataTypes.ENUM("admin", "student"), allowNull: false, defaultValue: "student" },
		},
		{ tableName: "users" }
	);
}


