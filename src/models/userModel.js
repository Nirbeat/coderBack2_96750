import { model, Schema } from "mongoose";

const userSchema = new Schema({
    first_name : String,
    last_name : String,
    email: {
        unique: true,
        type: String
    },
    password:{
        required: true,
        type: String
    }

});

export const userModel = model("user", userSchema);