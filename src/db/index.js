import mongoose from 'mongoose';

// mongoose.connect(process.env.MONGO_URI);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
    } catch (error) {
        console.error("Mongo DB Connection error",error);
        process.exit(1);
    }
};


export default connectDB;