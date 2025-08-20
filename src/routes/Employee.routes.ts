import express from 'express';
import { deleteEmployee, getEmployee, insertEmployee, updateEmployee } from '../controller/EmployeeController';

export const EmployeeRouter = express.Router();

EmployeeRouter.post("/insert",insertEmployee);
EmployeeRouter.delete("/delete/:id",deleteEmployee);
EmployeeRouter.put("/update/:id",updateEmployee);
EmployeeRouter.get("/",getEmployee);