import { pool } from "../../db";

const createSettingIntoDB= async(payload:any)=>{
const {user_id,theme,language,notification_enabled,timezone} = payload;

const result = await pool.query(
    `
    INSERT INTO settings (user_id,theme,language,notification_enabled,timezone) 
    VALUES ($1,$2,$3,$4,$5) 
    RETURNING *
    `,[user_id,theme,language,notification_enabled,timezone]);
    return result;
};



export const settingsService ={
    createSettingIntoDB
}