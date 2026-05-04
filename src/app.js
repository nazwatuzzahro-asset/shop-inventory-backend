import express from "express";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5000",
  }),
);
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/transactions", transactionRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
