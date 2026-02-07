import React from 'react'
import Nav from './NaV.JSX'
import { useSelector } from 'react-redux'
import { FaUtensils } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import OwnerItemCard from './ownerItemCard';

function OwnerDashboard() {
  const { myShopData } = useSelector(state => state.owner);
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#222] flex flex-col items-center text-white">
      <Nav />

      {/* No Shop Added */}
      {!myShopData && (
        <div className="flex justify-center items-center p-6 animate-fade-in">
          <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl p-6 border border-white/10 
                          hover:scale-[1.02] transition-transform duration-300 hover:shadow-orange-600/20">
            
            <div className="flex flex-col items-center text-center">
              <FaUtensils className="text-[#ff4d2d] w-16 h-16 mb-4 animate-bounce-slow" />

              <h2 className="text-2xl font-bold mb-2">Add Your Restaurant</h2>
              <p className="text-gray-300 mb-4">Start your business and reach thousands of customers.</p>

              <button
                className="bg-[#ff4d2d] text-white px-6 py-2 rounded-full font-semibold shadow-lg 
                           hover:bg-orange-500 transition-all active:scale-95"
                onClick={() => navigate("/create-edit-shop")}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}

      {/* If Shop Exists */}
      {myShopData && (
        <div className="w-full flex flex-col items-center gap-6 px-4 mt-10 animate-fade-in">
          
          <h1 className="text-3xl flex items-center gap-3 drop-shadow-lg">
            <FaUtensils className="text-[#ff4d2d] w-12 h-12 animate-pulse" />
            Welcome to {myShopData.name}
          </h1>

          {/* Shop Overview Card */}
          <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-xl border border-white/10 
                          hover:shadow-orange-600/20 transition-all duration-300 w-full max-w-3xl relative overflow-hidden">

            {/* Edit Button */}
            <div
              onClick={() => navigate("/create-edit-shop")}
              className="absolute top-4 right-4 bg-[#ff4d2d] hover:bg-orange-500 text-white p-2 rounded-full shadow-lg cursor-pointer 
                         transition-colors active:scale-90"
            >
              <FaPen size={18} />
            </div>

            <img
              src={myShopData.image}
              alt={myShopData.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <h1 className="text-2xl font-bold">{myShopData.name}</h1>
              <p className="text-gray-300">{myShopData.city}, {myShopData.state}</p>
              <p className="text-gray-400 mt-1">{myShopData.address}</p>
            </div>
          </div>

          {/* No Items */}
          {myShopData.items.length === 0 && (
            <div className="flex justify-center items-center p-6 animate-fade-in">
              <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl p-6 border border-white/10 
                              hover:shadow-orange-600/20 transition-all duration-300 hover:scale-[1.02]">
                
                <div className="flex flex-col items-center text-center">
                  <FaUtensils className="text-[#ff4d2d] w-16 h-16 mb-4 animate-bounce-slow" />

                  <h2 className="text-2xl font-bold mb-2">Add Food Item</h2>
                  <p className="text-gray-300 mb-4">Add your special dishes to attract more customers.</p>

                  <button
                    className="bg-[#ff4d2d] text-white px-6 py-2 rounded-full font-semibold shadow-lg 
                               hover:bg-orange-500 transition-all active:scale-95"
                    onClick={() => navigate("/add-item")}
                  >
                    Add Food
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Items List */}
          {myShopData.items.length > 0 && (
            <div className="flex flex-col items-center gap-4 w-full max-w-3xl mt-4">
              {myShopData.items.map((item, index) => (
                <div key={index} className="w-full animate-slide-up">
                  <OwnerItemCard data={item} />
                </div>
              ))}
            </div>
          )}

        </div>
      )}
    </div>
  )
}

export default OwnerDashboard;
