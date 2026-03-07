import { Shirt, Sparkles } from 'lucide-react'
import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from '../features/auth/authSlice';
import LM from "../assets/Lm_Image.png"

const Navbar = () => {
    const {user} = useSelector(state => state.auth)

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = () => {
        navigate("/")
        dispatch(logoutUser())
    }
    
    
  
return (
    <nav className={location?.pathname.includes("admin") ? "hidden" : "sticky top-0 z-50 bg-white border-b border-gray-200"}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to={"/"}>
                        <div className="flex items-center gap-2">
                            <img className="@apply h-10 w-10 rounded-full object-cover border border-gray-200 shadow-sm transition duration-300 hover:shadow-md hover:scale-105;" src={LM} alt="Libas Mitra" />
                            <span className="text-xl font-bold text-gray-900">LIBAS MITRA</span>
                        </div>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className={`text-gray-900 hover:text-red-600 transition-colors duration-300 font-medium ${location.pathname.includes("home") ? "font-bold" : "font-medium"}`}>Home</Link>
                        <Link to="/collections" className={`text-gray-700 hover:text-red-600 transition-colors duration-300 ${location.pathname.includes("collections") ? "font-bold" : "font-medium"}`}>Collections</Link>
                        <Link to="/about" className={`text-gray-700 hover:text-red-600 transition-colors duration-300 ${location.pathname.includes("about") ? "font-bold" : "font-medium"}`}>About</Link>
                        <Link to="/contact" className={`text-gray-700 hover:text-red-600 transition-colors duration-300 ${location.pathname.includes("contact") ? "font-bold" : "font-medium"}`}>Contact</Link>
                    </div>
                      {
                        user ? (<>
                        <div className='flex items-center justify-center space-x-5'>
                            <Link to={user?.isAdmin ? "/admin/dashboard" : "/auth/profile"}> <h1> Welcome {user?.name}</h1> </Link>
                            <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg transition-all duration-300 cursor-pointer">Logout</button>
                        </div>
                        </>) : (<Link to={"/login" } className="bg-red-600 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg transition-all duration-300">
                            Login
                      </Link>)
                      }
                </div>
            </div>


      </nav>
  )
}

export default Navbar