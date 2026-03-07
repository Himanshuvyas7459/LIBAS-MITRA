import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({

    couponCode : {
        type : String,
        unique : true,
        required : [true , "Please Type Coupon"],
    },
    couponDiscount : {
        type : Number,
        required : [true , "Please Enter % of Coupon"]
    },
    isActive : {
        type : Boolean,
        required : true,
        default : true
    }
},{
    timestamps : true
})

const Coupon = mongoose.model("Coupon" , couponSchema)

export default Coupon