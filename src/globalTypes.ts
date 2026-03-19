import { Request } from "express";

export interface IGetUserAuthInfoRequest extends Request {
  user?: UserData;
}

export interface UserData {
  name: string;
  email: string;
  role: string;
  organizationId: string;
}
