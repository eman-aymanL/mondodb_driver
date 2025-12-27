import { ObjectId } from "mongodb"
import Employee from "../../DB/Models/emp.emplyee.js"


//create
export const createEmp = async(req,res)=>{

    try{
        const emp = await Employee.insertOne({...req.body, createdAt:new Date()})
        return res.status(201).json({message:'employee created successfully'})
    }
    catch(error){
        res.status(500).json({message:'internal server error',error:error.message})
    }


}

//findOne
export const getSingleEmp = async(req,res)=>{
    try{
        const {id} = req.params;
        const emp= await Employee.findOne({_id:ObjectId.createFromHexString(id)})
        if(!emp){
            return res.status(404).json({message:'User Not Found'})
        }
        return res.status(200).json({message:'employee Fetched successfully',emp})

    }
    catch(error){
        return res.status(500).json({message:'internal server error',error:error.message})
    }
}

//find all
export const getAllEmp = async(req,res)=>{
    try{
        const emp = await Employee.find({}).sort({createdAt:1}).toArray()
        return res.status(200).json({message:'employees Fetched successfully',emp})
    }
    catch(error){
        return res.status(500).json({message:'internal server error',error:error.message})
    }
}

//updateEmp
export const updateEmp = async(req,res)=>{
    try{
        const{id}= req.params
       const emp = await Employee.findOneAndUpdate({_id:ObjectId.createFromHexString(id)},{$set:{...req.body}},
       {returnDocument:"after"})

       return res.status(200).json({message:'employee updated successfully',emp})

    }
    catch(error){
        return res.status(500).json({message:'internal server error',error:error.message})
    }
}

export const deleteeEmp = async(req,res)=>{

    try{
        const {id} = req.params
        const emp = await Employee.findOneAndDelete({_id: ObjectId.createFromHexString(id)},{includeResultMetadata:true})
        if(!emp){
            return res.status(404).json({message:'user Not Found'})    
        }
        return res.status(200).json({message:'user deleted successfully'})
    }

    catch(err){
        return res.status(500).json({message:'internal server error',error:error.message})
    }


}