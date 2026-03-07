import Coupon from "../models/couponModel.js"

const applyCoupon = async ( req , res) => { 

    // console.log(req.body)

    let {couponCode} = req.body

    if(!couponCode){
        res.status(409)
        throw new Error("Please Enter Coupon")
    }

    // Find If Coupon Exists

    let coupon = await Coupon.findOne({ couponCode : couponCode })

    if(!coupon){
        res.status(404)
        throw new Error("Invalid Coupon Code!")
    }

    res.status(200).json(coupon)
}

const couponController = { applyCoupon }

export default couponController