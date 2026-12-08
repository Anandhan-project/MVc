import sequelize from "../config/db";
import User from "./user";
import Task from "./task";

// One user has many tasks; each task belongs to one user
User.hasMany(Task, { foreignKey: "userId", onDelete: "CASCADE" });
Task.belongsTo(User, { foreignKey: "userId" });

export { sequelize, User, Task };