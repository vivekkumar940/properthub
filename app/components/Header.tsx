// components/Header.tsx
'use client'
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Home, BarChart3, Building, Briefcase, TrendingUp, Phone, User, ArrowRight, Sparkles } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative bg-gradient-to-r from-white via-blue-50 to-purple-50 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-lg">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-purple-700 transition-all duration-300">
                Properthub
              </span>
              <span className="text-xs text-gray-500 font-medium -mt-1">Property Comparison</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            <Link 
              href="/" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 group font-medium"
            >
              <Home className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Home
            </Link>
            <Link 
              href="/compare" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 group font-medium"
            >
              <BarChart3 className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Compare
            </Link>
            <Link 
              href="/residential" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 group font-medium"
            >
              <Building className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Residential
            </Link>
            <Link 
              href="/commercial" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all duration-300 group font-medium"
            >
              <Briefcase className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Commercial
            </Link>
            <Link 
              href="/price-trends" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-300 group font-medium"
            >
              <TrendingUp className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Price Trends
            </Link>
            <Link 
              href="/contact" 
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-all duration-300 group font-medium"
            >
              <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Contact
            </Link>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 group font-medium">
              <User className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Login
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 group animate-pulse">
              Sign Up
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200 hover:bg-white/80 transition-all duration-300" 
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-xl">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="space-y-4">
              {/* Mobile Navigation Links */}
              <div className="grid grid-cols-2 gap-3">
                <Link 
                  href="/" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <Home className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Home</span>
                </Link>
                <Link 
                  href="/compare" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 hover:bg-purple-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <BarChart3 className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Compare</span>
                </Link>
                <Link 
                  href="/residential" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-green-50 hover:bg-green-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <Building className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Residential</span>
                </Link>
                <Link 
                  href="/commercial" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-orange-50 hover:bg-orange-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <Briefcase className="w-5 h-5 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Commercial</span>
                </Link>
                <Link 
                  href="/price-trends" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-pink-50 hover:bg-pink-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <TrendingUp className="w-5 h-5 text-pink-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Price Trends</span>
                </Link>
                <Link 
                  href="/contact" 
                  className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-all duration-300 group"
                  onClick={() => setOpen(false)}
                >
                  <Phone className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-gray-700">Contact</span>
                </Link>
              </div>

              {/* Mobile Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 font-medium">
                  <User className="w-4 h-4" />
                  Login
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 animate-pulse">
                  Sign Up
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Contact Info */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
                  <span>India's #1 Property Platform</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
