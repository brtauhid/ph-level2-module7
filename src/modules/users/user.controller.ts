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
    const result = await userService.getAllUsersFromDB()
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

const getSingleUser = async(req:Request,res:Response)=>{
  try {
    const {id} = req.params;

    const result = await userService.getSingleUserFromDB(id as string)

      res.status(200).json({
      success:true,
      message:`Single user information retrived successfully`,
      data:result.rows[0]
    })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error?.message,
      error:error
    })
  }
}

const updateUser = async(req:Request,res:Response)=>{

  // name = COALESCE($1,name), -> ekhane COALESCE er mane hocche jodi $1(name) e kono update thake taile update ta hobe. r jodi kono update korar moto na thake taile null hishabe saita pass hobe and ager jai value ta ache saitai thakbe.
// WHERE id=$5 -> kon id te update ta hobe ta bujhay
// name ?? null -> ?? diye bujhacche j jodi name ta null or undifined hoy taile value ta NULL send korbe.
// RETURNING * -> update korar pore result ta return korte hoy. tai RETURNING * use kora hoy
// updated_At = NOW() -> jokhon e update kora hobe sai update er time ta DB te save hobe.
  try {
    const {id} = req.params;
    const result = await userService.updateUserFromDB(req.body, id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found!!",
      });
    }

      res.status(200).json({
      success:true,
      message:`Single user information updated successfully`,
      data:result.rows[0]
    })

  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
}

const deleteUser = async(req:Request,res:Response)=>{
  try {
    const {id} = req.params;
    
    const result = await userService.deleteUserFromDB(id as string)

      if(result.rowCount===0){
        res.status(404).json({
      success:false,
      message:"User not found!",
    });
    return;
      }

      res.status(200).json({
      success:true,
      message:`User deleted successfully`,
    })
    
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error?.message,
      error:error
    })
  }
}



export const userController ={
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
}