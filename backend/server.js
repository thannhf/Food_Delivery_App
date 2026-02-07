import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

const app = express();
const port = process.env.PORT || 4000;

connectDB()
connectCloudinary()

// middleware setup
app.use(express.json());
app.use(cors());

//define api router
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

//api endpoints
app.get("/", (req, res) => {
  res.send("API successfully connected!");
});

//start the server
app.listen(port, () => console.log(`Server is running on PORT: ${port}`));
