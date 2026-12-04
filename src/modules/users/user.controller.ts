import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req:Request, res:Response)=>{
  // console.log(req.body)
  // const body = req.body;
  
  try {
  
    const result = await userService.createUserIntoDB(req.body)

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
  
}

const getAllUsers = async(req:Request, res:Response)=>{
  try {
    const result = await userService.getAllUsersFromDB(req.body)
      // console.log(result)

    res.status(200).json({
      success:true,
      message:"All user list retrived",
      data:result.rows
    })

  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
}

export const userController ={
    createUser,
    getAllUsers,
}