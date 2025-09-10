import { useState } from "react";
import {
    Home,
    MessageSquare,
    Users,
    Settings,
    Moon,
    LogOut,
    Bot,
    Menu
} from "lucide-react"; // npm install lucide-react
import DashboardPage from "./DashboardPage";
import Navbar from "./Navbar";

export default function Sidebar() {
    const [open, setOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}  flex`}>

            {/* Sidebar */}
            <div
                className={`${open ? "w-60" : "w-16"
                    } ${darkMode ? "bg-gray-800" : "bg-white"} 
               h-screen p-3 pt-5  flex flex-col justify-between transition-all duration-300`}
            >
                {/* Top Section */}
                <div>
                    {/* Sidebar Toggle */}
                    <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setOpen(!open)}
                    >
                        <div className="p-2 bg-blue-500 rounded-lg">
                            <Menu className="text-white" size={20} />
                        </div>
                        {open && <h1 className="text-xl font-bold">ThinkFit</h1>}
                    </div>

                    {/* Menu Items */}
                    <ul className="mt-8 space-y-5">
                        <li className="flex items-center gap-3 cursor-pointer hover:text-blue-500">
                            <Home size={20} />
                            {open && <span>Dashboard</span>}
                        </li>

                        <li className="flex items-center gap-3 cursor-pointer hover:text-blue-500">
                            <Bot size={20} />
                            {open && <span>AI Chatbot</span>}
                        </li>

                        <li className="flex items-center gap-3 cursor-pointer relative hover:text-blue-500">
                            <MessageSquare size={20} />
                            {open && <span>Booking Appointment</span>}
                            {/* Notification Badge */}
                            <span
                                className={`absolute ${open ? "right-2" : "left-6"} bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full`}
                            >
                                1
                            </span>
                        </li>

                        <li className="flex items-center gap-3 cursor-pointer hover:text-blue-500">
                            <Users size={20} />
                            {open && <span>Users</span>}
                        </li>

                        <li className="flex items-center gap-3 cursor-pointer hover:text-blue-500">
                            <Settings size={20} />
                            {open && <span>Settings</span>}
                        </li>
                    </ul>
                </div>

                {/* Bottom Section */}
                <div className="space-y-5">
                    {/* Dark Mode */}
                    <div
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        <Moon size={20} />
                        {open && (
                            <div className="flex items-center gap-2">
                                <span>Dark Mode</span>
                                <div
                                    className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer ${darkMode ? "bg-blue-500" : "bg-gray-400"
                                        }`}
                                >
                                    <div
                                        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${darkMode ? "translate-x-5" : ""
                                            }`}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Logout */}
                    <div className="flex items-center gap-3 cursor-pointer hover:text-red-500">
                        <LogOut size={20} />
                        {open && <span>Logout</span>}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1   bg-[#0C7FDA]">
                {/* dashbord */}
            </div>
        </div>
    );
}
