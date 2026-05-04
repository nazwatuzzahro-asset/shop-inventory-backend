import express from "express";
const router = express.Router();

import * as controller from "../controllers/productController.js";

router.get("/", controller.getProducts);
router.post("/", controller.createProduct);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

export default router;
