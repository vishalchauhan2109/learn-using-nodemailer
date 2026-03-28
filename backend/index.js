import express from 'express';
import cors from 'cors';
import emailRoutes from "./routes/emailroutes.js";

const app = express();

// ✅ CORS should be FIRST middleware for dev
app.use(cors()); // allow all origins in local dev

app.use(express.json());

app.use("/api", emailRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});