import { Router } from "express";
import { settingsController } from "./settings.controller";

const router = Router();
router.post('/',settingsController.createSettings);


export const settingsRoute = router;