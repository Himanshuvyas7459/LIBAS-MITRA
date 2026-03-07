import{useDispatch, useSelector} from "react-redux"
import { Package, ShoppingCart, Tag, Users } from "lucide-react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from 'react-toastify';
import { LoadingScreen } from "../components/LoadingScreen";
import { getAllCoupons, getAllOrdersForAdmin, getAllProducts, getAllUsersForAdmin } from "../features/admin/adminSlice";


function Dashboard() {

    const {user} = useSelector(state => state.auth)
    const {adminIsLoading , adminIsSuccess , adminIsError , adminErrorMessage , allProducts , allOrders , allUsers , allCoupons , } = useSelector(state => state.admin)
    
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        if(!user?.isAdmin){
            navigate("/")
        }

       if(user?.isAdmin){
         // Api's Fetching
        dispatch(getAllUsersForAdmin())
        dispatch(getAllOrdersForAdmin())
        dispatch(getAllProducts())
        dispatch(getAllCoupons())
       }


        if(adminIsError && adminErrorMessage){
            navigate("/")
            toast.error(adminErrorMessage , {position : "top-center"})
        }
    },[user , adminIsError , adminErrorMessage])

    if(adminIsLoading){
        return(
            <LoadingScreen loadingMessage={"Admin Panel Loading..."}/>
        )
    }

    return (
        <Layout activeMenu="dashboard" pageTitle="Dashboard">
            <div className="space-y-8">
                <div className="grid grid-cols-4 gap-6"> 
                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-1">Total Users</h3>
                        <p className="text-3xl font-bold text-gray-900">{allUsers.length}</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Package className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-1">Total Products</h3>
                        <p className="text-3xl font-bold text-gray-900">{allProducts.length}</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <ShoppingCart className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-1">Total Orders</h3>
                        <p className="text-3xl font-bold text-gray-900">{allOrders.length}</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Tag className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-1">Active Coupons</h3>
                        <p className="text-3xl font-bold text-gray-900">{allCoupons.length}</p>
                    </div>

                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow-md border border-gray-200">
                        <div className="p-6 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                   {
                                    allOrders.map((order) => {
                                        return (
                                        <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-900">#{order._id[0] + order._id[1] + order._id[2]}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{order.user.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{order.totalBillAmount}</td>
                                        <td className="px-6 py-4">
                                        <span className={`px-6 py-4 text-sm text-gray-900 rounded-full ${order.status === "delivered" ? "bg-green-100 text-green-800" : order.status === "cancelled" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}`}>{order.status}</span>
                                        </td>
                                    </tr>
                                        )
                                    })
                                   }
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-md border border-gray-200">
                        <div className="p-6 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-gray-900">Recent Users</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {
                                    allUsers.map((user)=>{
                                        return (
                                            <div key={user._id} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50">
                                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                                                <span className="text-blue-600 font-semibold">{user.name[0]}</span>
                                            </div>
                                            <div>
                                              <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                                              <p className="text-sm text-gray-500">{user.email}</p>
                                            </div>
                                            <span className="ml-auto px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                             Active
                                            </span>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
}

export default Dashboard;