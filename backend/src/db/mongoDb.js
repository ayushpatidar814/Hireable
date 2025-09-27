import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log(`Databse connected ${connect.connection.host}`);
        
    } catch (err) {
        console.log("Error while connecting mongoDB", err);
    }
}

export default connectDB;