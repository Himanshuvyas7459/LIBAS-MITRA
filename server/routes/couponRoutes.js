import express from "express"

// Local Imports
import couponController from "../controllers/couponController.js"
import protect from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/" , protect.forAuthUsers , couponController.applyCoupon)

export default router