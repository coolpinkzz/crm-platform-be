import {Request,Response} from 'express';
import { createStaffService,getStaffService,getSingleStaff, updateStaffService} from './staff.service';
import { IGetUserAuthInfoRequest } from '../../globalTypes';

export const createStaff = async (req:IGetUserAuthInfoRequest,res:Response) =>{
    try{
        const organizationId = req?.user.organizationId;

        const staff = await createStaffService(req.body,organizationId)
    }
    catch(error:any){
        
    }
}