import type { Request, Response } from "express";
import { settingsService } from "./settings.service";

const createSettings = async(req:Request,res:Response)=>{
try {
    const result = await settingsService.createSettingIntoDB(req.body);

    res.status(201).json({
        success:true,
        message:"User setting created successfully!",
        data:result.rows[0],
    });

} catch (error:any) {
    res.status(500).json({
        success:false,
        message:error?.message,
        error:error
    });
}
};

export const settingsController ={
    createSettings
}