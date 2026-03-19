import mongoose from "mongoose";

export interface MemberDataProps{
    name:string;
    phone:string;
    email:string;
    gender:string;
    dateOfBirth:Date;
    joinDate:Date;
    planId:mongoose.Types.ObjectId;
    assignedStaffId:mongoose.Types.ObjectId;
    organizationId:mongoose.Types.ObjectId;
    status:string;
    notes:string
}