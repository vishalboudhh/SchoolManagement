import mongoose from "mongoose";

const ConnectDB = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected successfully`);
    } catch (error) {
        console.log(`Error in database connection`,error);
    }
}

export default ConnectDB;