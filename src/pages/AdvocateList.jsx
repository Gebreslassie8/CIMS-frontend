import React, { useState, useEffect } from 'react';
import { 
  FaUserTie, 
  FaPhone, 
  FaEnvelope, 
  FaSearch, 
  FaFilter,
  FaBriefcase,
  FaBalanceScale,
  FaClock
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import Navbar from "./Navbar";
import Footer from "./Footer";

const AdvocateList = () => {
  const [advocates, setAdvocates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [loading, setLoading] = useState(true);

  // Mock data - replace with API call in production
  useEffect(() => {
    const mockAdvocates = [
      {
        id: 1,
        name: "John Doe",
        phone: "+1234567890",
        email: "john.doe@lawfirm.com",
        specialty: "Criminal Law",
        experience: "12 years",
        casesHandled: 245,
        availability: "Available",
        rating: 4.8,
        image: "/images/lawyer1.jpg",
        motion: {
          floatRadius: 5,
          floatDuration: 8,
          rotateDuration: 20
        }
      },
      {
        id: 2,
        name: "Jane Smith",
        phone: "+1987654321",
        email: "jane.smith@legal.com",
        specialty: "Family Law",
        experience: "8 years",
        casesHandled: 178,
        availability: "Limited",
        rating: 4.6,
        image: "/images/lawyer2.jpg",
        motion: {
          floatRadius: 6,
          floatDuration: 7,
          rotateDuration: 18
        }
      },
      {
        id: 3,
        name: "Robert Johnson",
        phone: "+1122334455",
        email: "robert.j@justice.com",
        specialty: "Corporate Law",
        experience: "15 years",
        casesHandled: 320,
        availability: "Available",
        rating: 4.9,
        image: "/images/lawyer3.jpg",
        motion: {
          floatRadius: 4,
          floatDuration: 9,
          rotateDuration: 22
        }
      },
      {
        id: 4,
        name: "Emily Wilson",
        phone: "+1567890123",
        email: "emily.w@lawyers.com",
        specialty: "Civil Law",
        experience: "6 years",
        casesHandled: 95,
        availability: "Available",
        rating: 4.7,
        image: "/images/lawyer4.jpg",
        motion: {
          floatRadius: 5.5,
          floatDuration: 7.5,
          rotateDuration: 19
        }
      }
    ];

    setTimeout(() => {
      setAdvocates(mockAdvocates);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredAdvocates = advocates.filter(advocate => {
    const matchesSearch = advocate.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         advocate.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSpecialty === 'all' || advocate.specialty === filterSpecialty;
    return matchesSearch && matchesFilter;
  });

  const specialties = [...new Set(advocates.map(advocate => advocate.specialty))];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">         
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-blue-800 mb-2 text-center">Find Your Legal Advocate</h2>
          <p className="text-gray-600 text-center mb-8">Connect with experienced legal professionals</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4"
        >
          <div className="relative w-full md:w-1/2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search advocates by name or specialty..."
              className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <FaFilter className="text-gray-600" />
            <select
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              value={filterSpecialty}
              onChange={(e) => setFilterSpecialty(e.target.value)}
            >
              <option value="all">All Specialties</option>
              {specialties.map((spec, index) => (
                <option key={index} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAdvocates.length > 0 ? (
              filteredAdvocates.map(advocate => (
                <motion.div
                  key={advocate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    y: [0, -advocate.motion.floatRadius, 0, advocate.motion.floatRadius, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5 },
                    y: {
                      duration: advocate.motion.floatDuration,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex flex-col items-center mb-4">
                      <motion.div
                        className="relative mb-4"
                        animate={{
                          rotate: 360,
                        }}
                        transition={{
                          duration: advocate.motion.rotateDuration,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      >
                        <div className="w-24 h-24 rounded-full border-4 border-blue-100 overflow-hidden">
                          <img 
                            src={advocate.image} 
                            alt={advocate.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </motion.div>
                      <div className="text-center">
                        <h3 className="text-xl font-semibold text-gray-800">{advocate.name}</h3>
                        <p className="text-blue-600">{advocate.specialty}</p>
                        <span className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
                          advocate.availability === 'Available' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {advocate.availability}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon 
                          key={i} 
                          filled={i < Math.floor(advocate.rating)}
                        />
                      ))}
                      <span className="ml-1 text-gray-600">({advocate.rating})</span>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center">
                        <FaBriefcase className="text-gray-500 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Experience</p>
                          <p className="font-medium">{advocate.experience}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <FaBalanceScale className="text-gray-500 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Cases Handled</p>
                          <p className="font-medium">{advocate.casesHandled}+</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between">
                        <a 
                          href={`tel:${advocate.phone}`} 
                          className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                          title="Call"
                        >
                          <FaPhone />
                        </a>
                        <a 
                          href={`mailto:${advocate.email}`} 
                          className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                          title="Email"
                        >
                          <FaEnvelope />
                        </a>
                        <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors">
                          <FaClock />
                        </button>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                className="col-span-full text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-gray-500 text-lg">No advocates found matching your criteria</div>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setFilterSpecialty('all');
                  }}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

const StarIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-5 w-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
    />
  </svg>
);

export default AdvocateList;