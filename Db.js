import mongoose from "mongoose";
const mongo_URL="mongodb+srv://nisha:nisha2cluster0.faxjda2.mongodb.net//"

const mongoConnection =()=>{
    try {
        const connection = mongoose.connect(mongo_URL)
        console.log("Database Connected")
    } catch (error) {
        // console.log("error in db")
        console.log(error)     
    }
}

export default mongoConnection;