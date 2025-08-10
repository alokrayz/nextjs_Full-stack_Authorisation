import mongoose from "mongoose";

export async function connect(){
    console.log(process.env.MONGO_URI);
    try {
        mongoose.connect('mongodb+srv://alokray:alokray@cluster0.yscnie0.mongodb.net/')
        const connection = mongoose.connection;

        connection.on('connected', ()=>{
            console.log('Mongodb connected successfully')
        })

        connection.on('error', (err) =>{
            console.log('MongoDB connection error. Please make sure mongoDb is running' + err);
            process.exit();
        })
    } catch (error) {
        console.log('Something goes wrong!');
        console.log(error);
    }
}