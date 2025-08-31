import mongoose from "mongoose";
import validator from "validator";

const reserevationSchema = new mongoose.Schema({
    firstName:{
        type : String,
        required : true,
        minLength : [3, "Firstname must contain at least 4 characters"],
        maxLength : [30, "Firstname cannot exceed 30 characters"],
    },
     lastName:{
        type : String,
        required : true,
        minLength : [3, "Lastname must contain at least 4 characters"],
        maxLength : [30, "Lastname cannot exceed 30 characters"],
    },
    email:{
        type:String,
        required:true,
        validator:[validator.isEmail,"Provide a valid email"],
    },
    phone:{
        type : String,
        required : true,
        minLength : [10, "Phone number must contain 10 characters"],
        maxLength : [10, "Phone number must contain 10 characters"],
    },
    time:{
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true,
    },
});

export const Reservation = mongoose.model("Reservation", reserevationSchema);