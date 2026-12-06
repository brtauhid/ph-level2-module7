import { isBigIntObject } from "node:util/types";
import { pool } from "../../db";
import { SocketAddress } from "node:net";

const createProfileIntoDB = async(payload:any)=>{
const {user_id,bio, address, phone, gender} = payload;
const result = await pool.query(
    `
    INSERT INTO profile(user_id,bio,address,phone,gender) Values
    ($1,$2,$3,$4,$5) RETURNING *
    `,
    [user_id, bio, address, phone, gender]
)
return result
};

export const profileService = {
    createProfileIntoDB
}