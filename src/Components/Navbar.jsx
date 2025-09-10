import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-50 w-full shadow-md border-1 border-[#0000004f] ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Logo/Character */}
          <div className="flex items-center">
            <img
              src='src/assets/student image.png'
              alt="Logo Character"
              className="h-20 w-20 -ml-4" // slightly outside the navbar like screenshot
            />
          </div>

          {/* Right: Navigation Links */}
          <div className="flex items-center space-x-6 ">
            <a href="#about" className="text-black font-bold rounded-xl  px-4 py-2 hover:bg-[#E9F5FE] hover:text-[#0C7FDA] transition">
              About us
            </a>
            <a href="#guide" className="text-black font-bold rounded-xl  px-4 py-2 hover:bg-[#E9F5FE] hover:text-[#0C7FDA] transition">
              Guide
            </a>
            <a href="#login" className="text-black font-bold rounded-xl  px-4 py-2 hover:bg-[#E9F5FE] hover:text-[#0C7FDA] transition ">
              Login
            </a>
            <a
              href="#signup"
              className=" text-black font-bold px-4 py-2 rounded-lg hover:bg-[#E9F5FE] hover:text-[#0C7FDA] transition"
            >
              Sign up
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
