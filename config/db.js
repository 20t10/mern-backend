import mongoose from 'mongoose';
// MongoDB connection



const connectDB = async () =>{
    try{
        // add to env later
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully.")
    }
    catch(error){
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}

export default connectDB;


