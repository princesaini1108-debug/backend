import mongoose from "mongoose";

async function connectDb() {
    try {
        await mongoose.connect("mongodb://localhost:27017/studentadmission")
        console.log("database connected sucessfully...")
    
    
    } catch (error) {
        console.log("failed to connect Database", error)
        process.exit(1)
    }

}


export default connectDb;