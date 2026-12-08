import app from "./app/app.js"
import { connectDB } from "./config/db.js"

const connectServer = async () => {

    try {
        await connectDB()
        app.listen(3000,()=>{
            console.log("server is running on port 3000");
            
        })
        
    } catch (error) {
        console.log(error);
        
        
    }
    
}
connectServer()