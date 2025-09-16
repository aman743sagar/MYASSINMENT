import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import testimonialRoute from './Route/testimonialRoute.js';
import adminRoute from './Route/adminRoute.js';
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT|| 9000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/testimonial", testimonialRoute);
app.use("/admin", adminRoute);

app.get("/", (req, res) => {
  res.send("Server is working");
});


const start = async () => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log(`DB is connected`);
  app.listen(port, () => console.log(`Server listening on ${port}`));
};

start();
