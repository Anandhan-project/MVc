import { Router } from "express";
import * as c from "../controllers/usercontroller";

const router = Router();

router.post("/", c.createUser);
export default router;