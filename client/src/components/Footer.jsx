import { Shirt, Sparkles } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex items-center gap-2">
        <Shirt className="w-6 h-6 text-brown-400" />
            <span className="text-xl font-bold">LIBAS MITRA</span>
        </div>
             <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors duration-300">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors duration-300">Instagram</a>
                        <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors duration-300">Facebook</a>
                        <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors duration-300">LinkedIn</a>
                    </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-rose-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-rose-600 transition-colors">
                Terms
              </a>
            </div>
          </div>
        <div className="border-t border-gray-800 mt-4 pt-4 text-center text-gray-400">
            <p>&copy; 2026 Libas Mitra. All rights reserved.</p>
        </div>
        </div>
      </footer>
  )
}

export default Footer