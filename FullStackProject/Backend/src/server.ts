
import "dotenv/config";
import express from "express";
import prisma from "./config/prisma.js";
import authRoutes from "./routes/AuthRoutes.js";
import productRoutes from "./routes/ProductRoutes.js";
import cartRoutes from "./routes/CartRoutes.js";
import categoryRoutes from "./routes/CategoryRoutes.js";
import orderRoute from "./routes/OrderRoutes.js";
import AddressRoutes from "./routes/AddressRoutes.js";
import adminRoutes from "./routes/AdminRoutes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoute);
app.use("/api/addresses", AddressRoutes);
app.use("/api/admin", adminRoutes);

const PORT = Number(process.env.PORT) || 3001;

app.get("/test-prisma", async (req, res) => {
  try {
    await prisma.$connect();
    res.send("Prisma connected successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Prisma connection failed");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
