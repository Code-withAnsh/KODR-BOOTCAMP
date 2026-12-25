import dotenv from "dotenv";

dotenv.config();
import app from "./app.js";
import {connectDB} from "./config/db.js";

const PORT = process.env.PORT;

try {
  app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error("Error starting the server:", error);
}
