import mongoose from 'mongoose';

export const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Database connected successfully');
    } catch (error) {
        console.log('Error',error);
        process.exit(1); //1 exit with failure 0 if success
    }
}

