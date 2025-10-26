import Image from "next/image";
import { Search, MapPin, Home, TrendingUp, Star, Users, Award, ArrowRight, Sparkles } from "lucide-react";

type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  image: string;
  type: string;
  featured?: boolean;
  rating?: number;
  sqft?: string;
};

const demoProperties: Property[] = [
  {
    id: 1,
    title: "3 BHK Apartment in Noida",
    price: "₹85,00,000",
    location: "Sector 62, Noida",
    image: "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=800&q=80",
    type: "Apartment",
    featured: true,
    rating: 4.8,
    sqft: "1,200 sq ft",
  },
  {
    id: 2,
    title: "Plot in Greater Noida",
    price: "₹45,00,000",
    location: "Sector 150, Greater Noida",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    type: "Plot",
    rating: 4.5,
    sqft: "1,000 sq ft",
  },
  {
    id: 3,
    title: "Commercial Shop in Gurgaon",
    price: "₹1,20,00,000",
    location: "MG Road, Gurgaon",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    type: "Commercial",
    featured: true,
    rating: 4.9,
    sqft: "800 sq ft",
  },
  {
    id: 4,
    title: "2 BHK Apartment in Dwarka",
    price: "₹60,00,000",
    location: "Sector 12, Dwarka",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    type: "Apartment",
    rating: 4.6,
    sqft: "900 sq ft",
  },
  {
    id: 5,
    title: "Luxury Villa in Greater Noida",
    price: "₹3,50,00,000",
    location: "Sector 150, Greater Noida",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    type: "Villa",
    featured: true,
    rating: 4.9,
    sqft: "3,500 sq ft",
  },
  {
    id: 6,
    title: "1 BHK Studio in Delhi",
    price: "₹40,00,000",
    location: "Karol Bagh, Delhi",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    type: "Studio",
    rating: 4.3,
    sqft: "600 sq ft",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Noida",
    rating: 5,
    text: "Found my dream home in just 2 weeks! The platform made property comparison so easy.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Gurgaon",
    rating: 5,
    text: "Excellent service and transparent pricing. Highly recommended for property buyers.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Anita Singh",
    location: "Delhi",
    rating: 5,
    text: "The price comparison feature saved me ₹5 lakhs! Amazing platform for property hunting.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden min-h-screen flex items-center">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-yellow-400/15 to-red-400/15 rounded-full blur-2xl animate-bounce"></div>
          <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-gradient-to-r from-green-400/15 to-blue-400/15 rounded-full blur-2xl animate-bounce delay-500"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-white/10 to-white/5 rounded-full blur-xl animate-spin"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-pink-400 rounded-full animate-ping delay-300"></div>
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping delay-700"></div>
          <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-orange-400 rounded-full animate-ping delay-1000"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-16 lg:py-24 w-full">
          <div className="max-w-6xl mx-auto text-center">
            {/* Enhanced Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-white/20 animate-fade-in shadow-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400 animate-spin" />
                <span className="text-sm font-bold text-white">🏆 India's #1 Property Platform</span>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            
            {/* Enhanced Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight animate-slide-up">
              <span className="block text-white mb-2">Find Your Dream</span>
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
                Property in Delhi NCR
              </span>
            </h1>

            {/* Enhanced Subtitle */}
            <p className="text-xl lg:text-2xl mb-12 text-blue-100 max-w-3xl mx-auto font-light leading-relaxed animate-fade-in-delay">
              🏠 Compare prices, explore neighborhoods, and discover the perfect home with our comprehensive property platform
            </p>

            {/* Enhanced Search Bar */}
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 max-w-6xl mx-auto shadow-2xl border border-white/20 animate-scale-in">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-300"></div>
                  <div className="relative">
                    <MapPin className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6 group-hover:text-blue-500 transition-colors duration-300" />
                    <input
                      type="text"
                      placeholder="📍 Enter location (Noida, Gurgaon, Delhi...)"
                      className="w-full pl-14 pr-6 py-5 rounded-2xl border-0 bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-lg font-medium transition-all duration-300 hover:bg-white hover:shadow-xl"
                    />
                  </div>
                </div>
                <div className="flex-1 relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-300"></div>
                  <div className="relative">
                    <Home className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6 group-hover:text-purple-500 transition-colors duration-300" />
                    <select className="w-full pl-14 pr-6 py-5 rounded-2xl border-0 bg-white/95 text-gray-900 focus:outline-none focus:ring-4 focus:ring-purple-500/50 text-lg font-medium transition-all duration-300 hover:bg-white hover:shadow-xl">
                      <option>🏠 Property Type</option>
                      <option>🏢 Apartment</option>
                      <option>🏡 Villa</option>
                      <option>📐 Plot</option>
                      <option>🏪 Commercial</option>
                    </select>
                  </div>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-base flex items-center gap-2 transition-all duration-300 hover:shadow-lg">
                  <Search className="w-4 h-4" />
                  Search Properties
                </button>
              </div>

              {/* Quick Filters */}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <span className="text-sm text-blue-100 font-medium">Quick Filters:</span>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
                  🏠 2BHK
                </button>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
                  🏡 3BHK
                </button>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
                  💰 Under ₹50L
                </button>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
                  🏢 Ready to Move
                </button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-blue-100 animate-fade-in-delay">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">10,000+ Properties</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">50,000+ Happy Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:scale-110 transition-all duration-500 cursor-pointer">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-300 animate-float">
                <Home className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">10,000+</h3>
              <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Properties Listed</p>
            </div>
            <div className="text-center group hover:scale-110 transition-all duration-500 cursor-pointer">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:shadow-green-500/25 transition-all duration-300 animate-float-delay">
                <Users className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">50,000+</h3>
              <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Happy Customers</p>
            </div>
            <div className="text-center group hover:scale-110 transition-all duration-500 cursor-pointer">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:shadow-orange-500/25 transition-all duration-300 animate-float-delay-2">
                <TrendingUp className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">₹500Cr+</h3>
              <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Properties Sold</p>
            </div>
            <div className="text-center group hover:scale-110 transition-all duration-500 cursor-pointer">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:shadow-purple-500/25 transition-all duration-300 animate-float-delay-3">
                <Award className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">4.9/5</h3>
              <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-3 mb-8">
              <Star className="w-5 h-5 text-yellow-500 fill-current animate-pulse" />
              <span className="text-lg font-semibold text-gray-700">Premium Selection</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Featured Properties
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Discover our handpicked selection of premium properties across Delhi NCR
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {demoProperties.filter(prop => prop.featured).map((property, index) => (
          <div
            key={property.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transform hover:-translate-y-4 hover:scale-105 transition-all duration-500 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
          >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 left-3">
                    <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                      ⭐ Featured
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-white/95 backdrop-blur-sm text-gray-900 py-2 rounded-lg font-semibold text-sm hover:bg-white transition-all duration-300 flex items-center justify-center gap-1 animate-bounce">
                      Quick View
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                      {property.type}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold text-gray-700">{property.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 mb-2 flex items-center gap-2 text-sm">
                    <MapPin className="w-3 h-3 text-blue-500" />
                    {property.location}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{property.sqft}</span>
                    <span className="text-xl font-bold text-green-600">{property.price}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white py-2 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2 group animate-pulse">
                    View Details
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Properties */}
      <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-full px-6 py-3 mb-8">
              <Home className="w-5 h-5 text-blue-500 animate-bounce" />
              <span className="text-lg font-semibold text-gray-700">Complete Collection</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Explore All Properties
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Browse through our extensive collection of properties across Delhi NCR
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {demoProperties.map((property, index) => (
              <div
                key={property.id}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 group cursor-pointer border border-gray-100 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-white/95 backdrop-blur-sm text-gray-900 py-2 rounded-lg font-semibold text-sm hover:bg-white transition-all duration-300 flex items-center justify-center gap-1 animate-bounce">
                      Quick View
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                      {property.type}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold text-gray-700">{property.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 mb-2 flex items-center gap-2 text-sm">
                    <MapPin className="w-3 h-3 text-blue-500" />
                    {property.location}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{property.sqft}</span>
                    <span className="text-xl font-bold text-green-600">{property.price}</span>
                  </div>
                  <button className="w-full bg-gray-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white text-gray-700 py-2 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group animate-pulse">
                    View Details
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full px-6 py-3 mb-8">
              <Users className="w-5 h-5 text-purple-500 animate-pulse" />
              <span className="text-lg font-semibold text-gray-700">Customer Stories</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              What Our Customers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Real experiences from satisfied customers who found their dream homes
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 group hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
                <p className="text-sm text-gray-700 mb-4 italic leading-relaxed font-light">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-white shadow-md group-hover:scale-110 transition-transform duration-300"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">{testimonial.name}</h4>
                    <p className="text-xs font-medium text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
              </div>
        ))}
      </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-2xl animate-bounce"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
            <Sparkles className="w-5 h-5 text-yellow-400 animate-spin" />
            <span className="text-lg font-semibold">Ready to Get Started?</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
            Join thousands of satisfied customers who found their perfect home with Properthub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group animate-pulse">
              Start Searching
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group animate-pulse">
              Contact Agent
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
