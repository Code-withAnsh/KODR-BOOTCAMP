import app from "./src/app/app.js";
import connectDB from "./src/config/db.js";

const connectServer = async () => {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  } catch (error) {
    console.log(error);
  }
};
connectServer();
