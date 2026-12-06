import express, { type Application, type Request, type Response } from "express";
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
const app:Application = express()

app.use(express.json());
app.use(express.text())
app.use(express.urlencoded({extended:true}))


app.get('/', (req:Request, res:Response) => {
  console.log(req)
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Tauhid"
  })
})

app.use("/api/v1/users", userRoute);
app.use("/api/v1/profiles", profileRoute);



// getting all users 
app.use("/api/v1/users",userRoute)

// getting single user details

app.use("/api/v1/users/:id",userRoute)


// update user information
app.use("/api/v1/users/:id",userRoute)

// Delete user
app.use("/api/v1/users/:id", userRoute)

export default app