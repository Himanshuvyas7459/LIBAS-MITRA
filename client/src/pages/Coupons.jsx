import { Plus } from "lucide-react";
import Layout from "../components/Layout";
import { LoadingScreen } from "../components/LoadingScreen";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addCoupon, getAllCoupons } from "../features/admin/adminSlice";

function Coupons() {
        const {user} = useSelector(state => state.auth)
        const {adminIsLoading , adminIsSuccess , adminIsError , adminErrorMessage , allCoupons , } = useSelector(state => state.admin)
        
        const [formData , setFormData] = useState({
            couponCode : "",
            couponDiscount : ""
        })

        const {couponCode , couponDiscount} = formData

        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name] : e.target.value
            })
        }

        const navigate = useNavigate()
        const dispatch = useDispatch()

        const handleSubmit = (e) => {
            e.preventDefault()
            dispatch(addCoupon(formData))
            setFormData({
            couponCode : "",
            couponDiscount : ""
        })

        }
    
        useEffect(() => {
            if(!user?.isAdmin){
                navigate("/")
            }

            if(user?.isAdmin){
                // Api's Fetching
                dispatch(getAllCoupons())
            }
    
            if(adminIsError && adminErrorMessage){
                // navigate("/")
                toast.error(adminErrorMessage , {position : "top-center"})
            }
        },[user , adminIsError , adminErrorMessage])
    
        if(adminIsLoading){
            return(
                <LoadingScreen loadingMessage={"Coupons Loading..."}/>
            )
        }
        
    return (
        <Layout>
            <div className="space-y-8">

                {/* Create Coupon */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">
                            Create Coupon
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Coupon Code
                                    </label>
                                    <input
                                        value={couponCode}
                                        onChange={handleChange}
                                        name="couponCode"
                                        type="text"
                                        placeholder="e.g., SUMMER2026"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Discount Percentage
                                    </label>
                                    <input
                                        value={couponDiscount}
                                        onChange={handleChange}
                                        name="couponDiscount"
                                        type="number"
                                        placeholder="0"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                    />
                                </div>

                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium"
                                >
                                    <Plus className="w-4 h-4 inline mr-2" />
                                    Create Coupon
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Coupons Table */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200">

                    <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">
                            All Coupons
                        </h3>

                        <input
                            type="search"
                            placeholder="Search coupons..."
                            className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Code
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Discount
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Created On
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {
                                    allCoupons.map(coupon =>{
                                        return (
                                            <tr key={coupon._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                        {coupon.couponCode}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        {coupon.couponDiscount}%
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {new Date(coupon.createdAt).toLocaleDateString("en-IN")}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                            {coupon.isActive ? "Active" : "Expired"}
                                        </span>
                                    </td>
                                </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="p-6 border-t border-gray-200 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Showing 1 to 8 of 32 coupons
                        </p>

                        <div className="flex items-center gap-2">
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Previous
                            </button>
                            <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium">
                                1
                            </button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                2
                            </button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Next
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </Layout>
    );
}

export default Coupons;