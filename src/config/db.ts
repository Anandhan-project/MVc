import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

 const sequelize = new Sequelize(
    process.env.DB_NAME as string, 
    process.env.DB_USER as string, 
    process.env.DB_PASSWORD as string, 
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: "postgres",
        logging: false,
        pool: {
            max:10,
            min:0,
            acquire:30000,   //If all connections are busy, and a new request comes in,how long Sequelize will wait for a connection to free up before giving up.
            idle:10000       // If a connection sits in the pool doing absolutely nothing for 10 seconds, Sequelize will close it
        }
    }
);
export default sequelize;