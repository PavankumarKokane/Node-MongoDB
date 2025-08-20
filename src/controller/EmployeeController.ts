import { Request, Response } from "express";
import { EmployeeModel } from "../model/Employee.model";

export const insertEmployee = async(req:Request,res:Response)=>{
    const data = req.body;
    if(data.length > 0){
        const result = await EmployeeModel.insertMany(data);
        res.status(201).json({"message":"Employees Added","response":result});
    }else{
        const result = await EmployeeModel.insertOne(data);
        res.status(201).json({"message":"Employee Added","response":result});
    }
}

export const deleteEmployee = async(req:Request,res:Response)=>{
    const id = req.params.id;
    const result = await EmployeeModel.deleteOne({_id:{$eq:id}});
    res.status(200).json({"message":"Employee Deleted","response":result});
}

export const updateEmployee = async(req:Request,res:Response)=>{
    const id = req.params.id;
    const data = req.body;
    const result = await EmployeeModel.updateOne({_id:{$eq:id}},data);
    res.status(200).json({"message":"Employee Update","response":result});
}

export const getEmployee = async(req:Request,res:Response)=>{
    const result = await EmployeeModel.find({});
    res.status(200).json({"message":"Employee List","response":result});
}