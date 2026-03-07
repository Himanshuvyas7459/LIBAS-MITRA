import { useDispatch, useSelector } from "react-redux"
import {toast} from "react-toastify"
import ProductCard from "../components/ProductCard";
import { useEffect } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { getAllProducts } from "../features/products/productSlice";

function AllProducts() {

    const {products , productSuccess , productLoading , productError , productErrorMessage } = useSelector(state => state.product)

    const dispatch = useDispatch()


    useEffect(() => {

        // Api Call
        dispatch(getAllProducts())


        if(productError && productErrorMessage){
            toast.error(productErrorMessage , {position : "top-center"})
        }
    }, [productError , productErrorMessage])

    if(productLoading){
        return(
            <LoadingScreen loadingMessage={"Products Message"}/>
        )
    }

    return (
        <div className="min-h-screen bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 py-6">
                <nav className="text-sm text-gray-600 mb-6">
                    <span>Home</span> <span className="mx-2">/</span> <span className="text-neutral-900 font-medium">Collections</span>
                </nav>

                <div className="mb-8">
                    <h2 className="text-4xl font-bold text-neutral-900 mb-2">All Collections</h2>
                    <p className="text-gray-600">Discover AI-powered fashion with virtual try-on</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                        <main className="flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <p className="text-gray-600">Showing 24 products</p>
                            <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600">
                                <option>Most Popular</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Newest</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {
                                products.map((product) => {
                                    return (
                                        <ProductCard key={product._id} product={product} />
                                    )
                                })
                            }
                        </div>

                        <div className="flex justify-center items-center gap-2 mt-12">
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-600 hover:text-red-600 transition-colors">
                                Previous
                            </button>
                            <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm">1</button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-600 hover:text-red-600 transition-colors">2</button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-600 hover:text-red-600 transition-colors">3</button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-600 hover:text-red-600 transition-colors">
                                Next
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default AllProducts;