import React from 'react';

const DashboardPage = ({darkMode}) => {
    console.log(darkMode);
    
  return (
<div className={`flex flex-col items-center justify-start min-h-screen ${
  darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
} bg-gray-50 p-4 sm:p-6 md:p-10 space-y-8`}>
      
      {/* Banner Image */}
      <img
        src="src/assets/Dashbord-banner.png"
        alt="Classroom"
        className="w-full max-w-6xl h-[25rem] rounded-2xl shadow-lg  object-cover"
      />

      {/* Quote */}
      <p className="text-center text-gray-700 text-lg sm:text-xl md:text-2xl font-medium max-w-4xl">
        "All data is 100% anonymous and aggregated to protect student privacy."
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl">
        
        {/* Card 1 */}
        <div className="bg-[#c5dae1] p-6 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.5)]  transition transform hover:scale-102 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">12,000+</h2>
          <p className="text-lg font-semibold text-gray-800 mb-1">Students Benefited</p>
          <small className="text-gray-500">Direct student wellness support.</small>
        </div>

        {/* Card 2 */}
        <div className="bg-[#c5dae1] p-6 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.5)]  transition transform hover:scale-102 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">100+</h2>
          <p className="text-lg font-semibold text-gray-800 mb-1">Counselors Connected</p>
          <small className="text-gray-500">Bridging students with experts.</small>
        </div>

        {/* Card 3 */}
        <div className="bg-[#c5dae1] p-6 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.5)]  transition transform hover:scale-102 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-purple-600 mb-2">8+</h2>
          <p className="text-lg font-semibold text-gray-800 mb-1">Languages Supported</p>
          <small className="text-gray-500">Multilingual accessibility across India.</small>
        </div>

        {/* Card 4 */}
        <div className="bg-[#c5dae1] p-6 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.5)]  transition transform hover:scale-102 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-red-600 mb-2">100%</h2>
          <p className="text-lg font-semibold text-gray-800 mb-1">Anonymous Insights</p>
          <small className="text-gray-500">Secure, aggregated data for admins.</small>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
