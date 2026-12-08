import express,{Request,Response,NextFunction} from "express";
import dotenv from "dotenv";
import {sequelize} from "./models";
import userRoutes from "./routes/userRoutes";
dotenv.config();

const app=express();
app.use(express.json());
app.use("/api/users", userRoutes);

app.use((err:Error, req:Request, res:Response, next:NextFunction)=>{
    console.error(err.stack);
    res.status(500).json({error: "Something went wrong!"});
});

const PORT=process.env.PORT || 5000;
async function start():Promise<void>{
    try{
        await sequelize.authenticate();
        console.log("Database connected");
        await sequelize.sync();
        console.log(`server is running on http://localhost:${PORT}`)
    } catch (err) {
        console.error("Unable to connect to the database:", err);
    }  
}

start();