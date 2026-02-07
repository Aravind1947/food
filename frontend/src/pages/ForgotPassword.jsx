import axios from 'axios';
import React, { useState } from 'react';
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { ClipLoader } from 'react-spinners';

import bgImg from '../assets/restaurent.jpg';// ⭐ background image

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      await axios.post(`${serverUrl}/api/auth/send-otp`, { email }, { withCredentials: true });
      setErr("");
      setStep(2);
    } catch (error) {
      setErr(error.response?.data?.message);
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      await axios.post(`${serverUrl}/api/auth/verify-otp`, { email, otp }, { withCredentials: true });
      setErr("");
      setStep(3);
    } catch (error) {
      setErr(error.response?.data?.message);
    }
    setLoading(false);
  };

  const handleResetPassword = async () => {
    if (newPassword !== confirmPassword) {
      setErr("Passwords do not match");
      return;
    }
    setLoading(true);

    try {
      await axios.post(`${serverUrl}/api/auth/reset-password`, { email, newPassword }, { withCredentials: true });
      setErr("");
      navigate("/signin");
    } catch (error) {
      setErr(error.response?.data?.message);
    }
    setLoading(false);
  };

  return (
    <div
      className="flex w-full items-center justify-center min-h-screen p-4 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* glass card */}
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl w-full max-w-md p-8 text-white">

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <IoIosArrowRoundBack
            size={34}
            className="text-[#ff4d2d] cursor-pointer"
            onClick={() => navigate("/signin")}
          />
          <h1 className="text-3xl font-bold text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>

        {/* Step 1 – Email */}
        {step === 1 && (
          <div>
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff4d2d]"
                placeholder="Enter your Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>

            <button
              className="w-full font-semibold py-2 rounded-lg bg-[#ff4d2d] hover:bg-[#e64323] transition duration-300"
              onClick={handleSendOtp}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Send OTP"}
            </button>

            {err && <p className="text-red-400 text-center mt-3">*{err}</p>}
          </div>
        )}

        {/* Step 2 – OTP */}
        {step === 2 && (
          <div>
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-1">OTP</label>
              <input
                type="text"
                className="w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff4d2d]"
                placeholder="Enter OTP"
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
              />
            </div>

            <button
              className="w-full font-semibold py-2 rounded-lg bg-[#ff4d2d] hover:bg-[#e64323] transition duration-300"
              onClick={handleVerifyOtp}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Verify OTP"}
            </button>

            {err && <p className="text-red-400 text-center mt-3">*{err}</p>}
          </div>
        )}

        {/* Step 3 – Reset Password */}
        {step === 3 && (
          <div>
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-1">New Password</label>
              <input
                type="password"
                className="w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff4d2d]"
                placeholder="Enter New Password"
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                className="w-full bg-white/10 text-white border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:border-[#ff4d2d]"
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
              />
            </div>

            <button
              className="w-full font-semibold py-2 rounded-lg bg-[#ff4d2d] hover:bg-[#e64323] transition duration-300"
              onClick={handleResetPassword}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Reset Password"}
            </button>

            {err && <p className="text-red-400 text-center mt-3">*{err}</p>}
          </div>
        )}

      </div>
    </div>
  );
}

export default ForgotPassword;
