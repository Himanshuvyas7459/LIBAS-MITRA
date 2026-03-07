import Product from "../models/productModel.js"

const getProducts = async(req , res) => {
   let products = await Product.find()

    if(!products){
        res.send(404)
        throw new Error("products Not Found!")
    }else {
        res.status(200).json(products)
    }
}

const getProduct = async(req , res) => {
    let product = await Product.findById(req.params.pid)

    if(!product){
        res.send(404)
        throw new Error("Product Not Found!")
    }else {
        res.status(200).json(product)
    }
}

const productController = {getProducts , getProduct}

export default productController