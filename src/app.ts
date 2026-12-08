import express, { type Application, type Request, type Response } from "express";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { settingsRoute } from "./modules/settings/settings.route";
import { authRouter } from "./modules/auth/auth.router";
import logger from "./middleware/logger";
import fs from "fs";
const app:Application = express()

// Custom middlewares
app.use(logger);

//Built-in middlewares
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
app.use("/api/v1/settings",settingsRoute);
app.use("/api/v1/auth", authRouter);





export default app