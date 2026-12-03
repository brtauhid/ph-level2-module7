import { Router, type Request, type Response } from "express";
import { pool } from "../../db";

const router = Router();

router.post('/', async (req:Request, res:Response)=>{
  // console.log(req.body)
  // const body = req.body;
  
  try {
  const {name,age,email, password} = req.body;

  const result = await pool.query(`
    INSERT INTO users(name,age,email,password)
    VALUES($1,$2,$3,$4) RETURNING *
    `,[name,age,email,password]
  ); 

    // console.log(id)

  res.status(201).json({
    success: true,
    message: "New user created",
    // data: {section,name,age}, // -> ai data ta postmane e response hishabe dekhacche. 
    data: result.rows[0]
  })
  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
  
});

export const userRoute = router;