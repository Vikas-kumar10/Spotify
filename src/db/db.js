const mongoose= require("mongoose")

async function connectDb(params) {
     try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DataBase is Connected Successfully");
        
     } catch (error) {
        console.error("SomeThinng Error in Databse",error);
        
     }
}
module.exports= connectDb;