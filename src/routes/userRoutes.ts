import { Router } from "express";
import * as c from "../controllers/usercontroller";

const router = Router();

router.post("/", c.createUser);
// router.get("/",c.getUser)
export default router;