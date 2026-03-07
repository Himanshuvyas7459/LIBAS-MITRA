import mongoose from "mongoose";

const tryOnSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    credits : {
        type : Number,
        default : 5,
        required : true
    }
},{
    timestamps : true
})

const TryOnCredits = mongoose.model("TryOnCredits" , tryOnSchema)

export default TryOnCredits