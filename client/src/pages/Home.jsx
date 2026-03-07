import FeaturedCatagory from "../components/FeaturedCatagory";
import Hero from "../assets/Heros.png"
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 lg:py-15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-tight">
                Try Before You Wear
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience virtual try-on and discover the perfect fit with LIBAS MITRA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-rose-600 text-white font-medium rounded-lg hover:text-white transition-colors shadow-sm cursor-pointer transform transition-transform duration-300 ease-out
               hover:scale-105">
                  Try Virtual Try-On
                </button>
                <button className="px-8 py-4 bg-white text-gray-900 font-medium rounded-lg border-2 border-gray-900 hover:text-yellow-500 transition-colors cursor-pointer transform transition-transform duration-300 ease-out
               hover:scale-105">
                <Link to="/collections">
                  Explore Collection
                </Link>
                </button>
              </div>
            </div>
            <div className="relative">
                        <div
                            className="aspect-square bg-cover bg-center rounded-3xl flex items-center justify-center relative overflow-hidden"
                            style={{
                                backgroundImage: `url(${Hero})`
                            }}>
                            <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-transparent opacity-40"></div>
                            <div className="relative text-center p-8 z-10">
                                <Sparkles className="w-24 h-24 text-white mx-auto mb-4" />
                                <p className="text-white text-lg font-semibold">AI-Powered Fashion Preview</p>
                            </div>
                        </div>
                        </div>
            </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 rounded-full mx-auto flex items-center justify-center">
                <div className="w-8 h-8 bg-rose-600 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Virtual Try-On
              </h3>
              <p className="text-gray-600 leading-relaxed">
                See how garments look on you before making a purchase with our advanced virtual fitting technology.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 rounded-full mx-auto flex items-center justify-center">
                <div className="w-8 h-8 bg-rose-600 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Perfect Fit Preview
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Make confident decisions with accurate size recommendations tailored to your measurements.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 rounded-full mx-auto flex items-center justify-center">
                <div className="w-8 h-8 bg-rose-600 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Curated Indian Fashion
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Explore a handpicked collection of traditional and contemporary Indian garments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedCatagory/>
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Step into the future of fashion shopping
          </h2>
          <button className="px-8 py-4 bg-rose-600 text-white font-medium rounded-lg hover:text-white cursor-pointer transition-colors shadow-sm transform transition-transform duration-300 ease-out
               hover:scale-105">
            <Link to="/collections">
            Get Started
            </Link>
          </button>
        </div>
      </section>

      
    </div>
  );
}

export default Home;
