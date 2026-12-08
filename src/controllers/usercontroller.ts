import { Request, Response } from "express";
import { ValidationError, UniqueConstraintError } from "sequelize";
import { User,Task } from "../models";


type IdParams={
    id:string;
}
type UserBody={
    name:string;
    email:string;
}
export const createUser=async(req:Request<{}, {}, UserBody>, res:Response)=>{
    try{
        const user=await User.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        if(err instanceof UniqueConstraintError){
            res.status(400).json({error:"Email already exists"});
            return;
        }
        if(err instanceof ValidationError){
            res.status(400).json({error:err.errors.map(e=>e.message)});
            return;
        }
        res.status(500).json({error:"Internal server error"});
    }
};