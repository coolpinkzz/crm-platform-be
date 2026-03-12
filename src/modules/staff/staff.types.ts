import { StaffRole } from "./staff.model";

export interface StaffDataProps{
    name:string;
    email:string;
    phone:string;
    password:string;
    role:StaffRole
}