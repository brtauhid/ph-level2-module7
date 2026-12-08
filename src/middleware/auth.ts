import type { NextFunction, Request, Response, } from "express";

const auth = (req: Request,res: Response, next: NextFunction)=>{
    console.log("this route is protected");

    const token = req.headers.authorization;
    console.log(token)
    if(!token){
        res.status(401).json({
        success: false,
        message:"Unauthorized Access!"
        })
    }
    next();
}

export default auth;