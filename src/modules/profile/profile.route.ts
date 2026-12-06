import { Router } from "express";
import app from "../../app";
import { profileController } from "./profile.controller";

const router = Router();

router.post('/', profileController.createProfile)

export const profileRoute = router;