import {
  Model,                                          //base sequelize model class (provides db methods)
  DataTypes,                                     //SQL compatible fields types (define column storage types)
  InferAttributes,                              // infers instance attributes  from declraed properties (ts knows what  a fetched user contain)
  InferCreationAttributes,                     //infers creation input attributes (ts checks "user.create(...)" input)
  CreationOptional,
} from "sequelize";
import sequelize from "../config/db";

class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare id: CreationOptional<number>;        // DB creates it(types id without emitting a class field)
  declare name: string;
  declare email: string;
  // declare createdAt: CreationOptional<Date>;
  // declare updatedAt: CreationOptional<Date>;
}

User.init(                                    //to connect with db --tells sequelize the db column definiation and table configuration(blueprint of model)
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,                  // no duplicate emails
      validate: { isEmail: true },   // must look like an email
    },
    // createdAt: DataTypes.DATE,
    // updatedAt: DataTypes.DATE,
  },
  { sequelize, tableName: "users" ,timestamps:false}   //disable 
 );

export default User;