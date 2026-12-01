const { error } = require('three')
const User=require('../models/user')

const createUser=async(req,res)=>{
    try{
        const{name,email}=req.body
        if(!name || !email){
            return res.status(400).json({error:"name and email req"})
        }
        const user=await User.create({name,email})
        return res.status(201).json({message:"user completed"})

    }catch(err){return res.status(500).json({error:err.message})}
}
