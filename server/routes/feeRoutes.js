import { Router } from "express";
import { createFeeRecord } from "../controllers/feeController.js";

const router = Router();

router.post("/all", createFeeRecord);

export default router;
