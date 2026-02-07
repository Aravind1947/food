import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { serverUrl } from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import { ClipLoader } from 'react-spinners';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import bgImg from '../assets/restaurent.jpg';

function SignIn() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const handleSignIn = async () => {
        setLoading(true);
        try {
            const result = await axios.post(`${serverUrl}/api/auth/signin`, {
                email,
                password
            }, { withCredentials: true });
            dispatch(setUserData(result.data));
            setErr("");
        } catch (error) {
            setErr(error?.response?.data?.message);
        }
        setLoading(false);
    };

    const handleGoogleAuth = async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        try {
            const { data } = await axios.post(`${serverUrl}/api/auth/google-auth`, {
                email: result.user.email,
            }, { withCredentials: true });
            dispatch(setUserData(data));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div
            className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center relative"
            style={{
                backgroundImage: `url(${bgImg})`
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/70"></div>

            {/* Glass Card */}
            <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl w-full max-w-md p-8 text-white">
                
                <h1 className="text-4xl font-bold mb-2 text-center">FastDelevery</h1>
                <p className="text-gray-300 mb-8 text-center">
                    Sign in to continue your journey
                </p>

                {/* Email */}
                <div className='mb-4'>
                    <label className='block text-gray-300 font-medium mb-1'>
                        Email
                    </label>
                    <input
                        type="email"
                        className='w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff4d2d]'
                        placeholder='Enter your Email'
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        required
                    />
                </div>

                {/* Password */}
                <div className='mb-4'>
                    <label className='block text-gray-300 font-medium mb-1'>
                        Password
                    </label>
                    <div className='relative'>
                        <input
                            type={showPassword ? "text" : "password"}
                            className='w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:border-[#ff4d2d]'
                            placeholder='Enter your password'
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            required
                        />

                        <button
                            className='absolute right-3 top-3 text-gray-300 cursor-pointer'
                            onClick={() => setShowPassword(prev => !prev)}
                        >
                            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                    </div>
                </div>

                <div
                    className='text-right mb-4 cursor-pointer text-[#ff4d2d]'
                    onClick={() => navigate("/forgot-password")}
                >
                    Forgot Password?
                </div>

                {/* Sign In Button */}
                <button
                    className='w-full font-semibold py-2 rounded-lg bg-[#ff4d2d] hover:bg-[#e64323] transition duration-300'
                    onClick={handleSignIn}
                    disabled={loading}
                >
                    {loading ? <ClipLoader size={20} color='white' /> : "Sign In"}
                </button>

                {err && <p className='text-red-400 text-center mt-3'>*{err}</p>}

                {/* Google Auth */}
                <button
                    className='w-full mt-4 flex items-center justify-center gap-2 border border-gray-400 rounded-lg px-4 py-2 hover:bg-white/20 transition duration-300'
                    onClick={handleGoogleAuth}
                >
                    <FcGoogle size={22} />
                    <span>Sign In with Google</span>
                </button>

                <p
                    className='text-center mt-6 cursor-pointer text-gray-300'
                    onClick={() => navigate("/signup")}
                >
                    Don't have an account?  
                    <span className='text-[#ff4d2d] ml-1'>Sign Up</span>
                </p>
            </div>
        </div>
    );
}

export default SignIn;
