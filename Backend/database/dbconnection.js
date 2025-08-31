import mongoose from "mongoose";

export const dbconnection = ()=>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"restaurant1"
    }).then(()=>{
        console.log("connected through database successfully");
    }).catch(err=>{
        console.log(`some error occured ${err}`);
    })
}