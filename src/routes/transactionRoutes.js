import express from "express";
const router = express.Router();

import * as controller from "../controllers/transactionController.js";

router.post("/", controller.createTransaction);
router.get("/", controller.getTransactions);

export default router;
