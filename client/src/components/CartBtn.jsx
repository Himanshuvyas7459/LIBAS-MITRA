import {ShoppingCart} from "lucide-react"
import { Link } from "react-router-dom"

const CartBtn = () => {
    return (
        <div className="fixed bottom-5 left-5 transform transition-transform duration-300 ease-out
               hover:scale-110">
            <Link to={"/auth/cart"} className="bg-black text-white font-bold text-xl flex items-center justify-center p-2 h-12 w-12 rounded-full"> <ShoppingCart/></Link>
        </div>
    )
}

export default CartBtn