import { toast } from "react-toastify";
import Layout from "../components/Layout";
import { LoadingScreen } from "../components/LoadingScreen";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllOrdersForAdmin, orderUpdate } from "../features/admin/adminSlice";


function Orders() {

    const {user} = useSelector(state => state.auth)
    const {adminIsLoading , adminIsSuccess , adminIsError , adminErrorMessage , allOrders } = useSelector(state => state.admin)
    

    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Handle Order Update 
    const handleOrderUpdate = (orderDetails) => {
        dispatch(orderUpdate(orderDetails))
    }

    useEffect(() => {
        if(!user?.isAdmin){
            navigate("/")
        }

        if(user?.isAdmin){
            // Api's Fetching
            dispatch(getAllOrdersForAdmin())
       }



        if(adminIsError && adminErrorMessage){
            toast.error(adminErrorMessage , {position : "top-center"})
        }
    },[user , adminIsError , adminErrorMessage])

    if(adminIsLoading){
        return(
            <LoadingScreen loadingMessage={"Orders Loading..."}/>
        )
    }

    return (
        <Layout>
            <div className="bg-white rounded-xl shadow-md border border-gray-200">

                {/* Header */}
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">
                            All Orders
                        </h3>

                        <input
                            type="search"
                            placeholder="Search orders..."
                            className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                    Order ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                    Discount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                    Total Amount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                    Order Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                            {
                                allOrders.map(order => {
                                    return (
                                        <tr key={order._id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                    #{order._id}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-900">
                                   {order?.user?.name}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                        {!order.coupon ? "N/A" : order.coupon}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                    ₹{order.totalBillAmount}
                                </td>
                                <td className="px-6 py-4">
                                    <select onChange={(e) => handleOrderUpdate({orderId : order._id , status : e.target.value})}
                                        className="px-3 py-1 text-xs font-semibold rounded-lg border border-gray-300 bg-white"
                                        defaultValue={order.status}
                                    >
                                        <option value={"placed"}>Placed</option>
                                        <option value={"dispatched"}>Dispatched</option>
                                        <option value={"cancelled"}>Cancelled</option>
                                        <option value={"delivered"}>Delivered</option>
                                    </select>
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
                        Showing 1 to 8 of 8,392 orders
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
                            3
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Next
                        </button>
                    </div>
                </div>

            </div>
        </Layout>
    );
}

export default Orders;