import mongoose,{Schema} from "mongoose";
import { Employee } from "../interface/Employee.interface";

const EmployeeSchema: Schema = new mongoose.Schema({
  _id: {
    type: Number,
    required: true,
    unique: true,
  },
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
  },
  position: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  dateOfJoining: {
    type: Date,
    required: true,
  },
  salary: {
    type: Number,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

interface EmployeeInterface extends Document,Employee{}

export const EmployeeModel = mongoose.model<EmployeeInterface>("Employee",EmployeeSchema);