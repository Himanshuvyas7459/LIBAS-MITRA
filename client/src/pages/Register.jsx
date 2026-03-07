import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../features/auth/authSlice";

function Register() {

  const {isLoading , isSuccess , isError , message , user} = useSelector(state => state.auth)

  const [formData , setFormData] = useState({name : "" , email : "" , phone : "" , password : "" , confirmPassword : "" , address : "" ,})

  const {name , email , phone , password , confirmPassword , address} = formData

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Register User

    if(password !== confirmPassword){
      toast.error("Passwords Not Match!" , {position : "top-center"})
    }else{
      dispatch(registerUser(formData))
    }

  }

  useEffect(() => {

    if(user){
      navigate("/")
    }

    if(isError && message){
      toast.error(message , { position : "top-center" })
    }

  },[user , isError , message])

  if(isLoading){
    return(
      <h1 className="text-center my-10">Loading .....</h1>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">
            LIBAS MITRA
          </h1>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">
              Create Your Account
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullname" className="block text-sm font-medium text-gray-900 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="name"
                value = {name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value = {email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                Phone
              </label>
              <input
                type="phone"
                id="phone"
                name="phone"
                value = {phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Enter your Phone No."
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value = {password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-900 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value = {confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Confirm your password"
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-900 mb-2">
                Your Address
              </label>
              <input
                type="address"
                id="address"
                name="address"
                value = {address}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent transition-all"
                placeholder="Enter Your Address"
              />
            </div>
                        <div>
                           <label className="flex items-start gap-3 text-sm text-gray-700">
                                <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-600" />
                                <span>
                                    I agree to the{' '}
                                    <a href="#" className="text-red-600 hover:text-red-700 font-medium transition-colors duration-300">
                                        Terms & Conditions
                                    </a>{' '}
                                    and{' '}
                                    <a href="#" className="text-red-600 hover:text-red-700 font-medium transition-colors duration-300">
                                        Privacy Policy
                                    </a>
                                </span>
                            </label>
                        </div>

            <button
              type="submit"
              className="w-full px-4 py-3 bg-rose-600 cursor-pointer text-white font-medium rounded-lg hover:bg-rose-700 transition-colors shadow-sm"
              >
              Register
            </button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-rose-600 font-medium hover:text-rose-700 transition-colors">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
