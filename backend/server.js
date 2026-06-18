import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import "dotenv/config";
import recipeRouter from "./routes/recipeRoute.js";
import contactRouter from "./routes/contactRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import adminRouter from "./routes/adminRoute.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5175",
    "https://masterchef-frontend.onrender.com",
    "https://masterchef-backend-ld1h.onrender.com"
  ],
  credentials: true
}));

app.use(express.json());

connectDB()
  .then(() => console.log("Database connected"))
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });

app.use("/api/food", foodRouter);
app.use("/images", express.static("upload"));
app.use("/api/user", userRouter);
app.use("/api/recipe", recipeRouter);
app.use("/api/contact", contactRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server Started on port ${port}`);
});