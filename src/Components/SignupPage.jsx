import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { FaUser, FaLock, FaFacebookF, FaGoogle, FaTwitter } from 'react-icons/fa';

const SignupPage = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const password = watch('password');

    const onSubmit = (data) => {
        console.log('Signup attempt with:', data);
        toast.success('Signed up successfully!');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#0C7FDA] font-sans p-4 sm:p-6">
            <div className="bg-white w-full max-w-sm sm:max-w-md p-8 rounded-2xl shadow-2xl text-center backdrop-blur-sm transition-all duration-300 hover:shadow-3xl">

                <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">Create your account!</h1>

                <img
                    src="src/assets/student image.png"
                    alt="ThinkFit Mascot"
                    className="mx-auto w-40 h-40 object-contain mb-6"
                    onError={(e) => { e.target.src = "https://placehold.co/150x150?text=Image+Error"; }}
                />

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" autoComplete="off">

                    {/* Username / Email */}
                    <div className="relative mx-auto w-[90%]">
                        <FaUser className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Username or Email"
                            {...register('email', { required: 'Email is required' })}
                            className={`w-full px-10 py-2.5 border-2 rounded-xl focus:outline-none ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        />
                    </div>

                    {/* Password */}
                    <div className="relative mx-auto w-[90%]">
                        <FaLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="password"
                            placeholder="Password"
                            {...register('password', { required: 'Password is required' })}
                            className={`w-full px-10 py-2.5 border-2 rounded-xl focus:outline-none ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="relative mx-auto w-[90%]">
                        <FaLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            {...register('confirmPassword', {
                                required: 'Confirm password is required',
                                validate: value => value === password || 'Passwords do not match'
                            })}
                            className={`w-full px-10 py-2.5 border-2 rounded-xl focus:outline-none ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
                        />
                    </div>

                    {/* Signup Button */}
                    <button
                        type="submit"
                        className="w-[90%] mx-auto block py-2.5 bg-gradient-to-r from-[#FF6B6B] to-[#FF4F4F] text-white font-bold rounded-full shadow-lg hover:shadow-xl transition transform hover:scale-102"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Divider */}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm text-gray-500">
                        <span className="bg-white px-4">or</span>
                    </div>
                </div>

                {/* Social Signup Buttons */}
                <div className="flex justify-center space-x-6">
                    <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition transform hover:scale-110">
                        <FaFacebookF className="text-blue-600 w-5 h-5" />
                    </button>

                    <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition transform hover:scale-110">
                        <FaGoogle className="text-red-500 w-5 h-5" />
                    </button>

                    <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition transform hover:scale-110">
                        <FaTwitter className="text-blue-400 w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
