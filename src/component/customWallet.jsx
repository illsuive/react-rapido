import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ManageWallet } from '../store/UserStore.js';
import { Wallet, PlusCircle, CreditCard, IndianRupee, Plus, X } from 'lucide-react';

const CustomWallet = () => {
  const dispatch = useDispatch();
  
  // Safe destructuring
  const { walletBalance } = useSelector((state) => state.user.userData?.details || { walletBalance: 0 });
  
  const [isDrop, setIsDrop] = useState(false);
  const [amountToAdd, setAmountToAdd] = useState(""); // Unified state for the amount

  const quickAmounts = [10, 25, 50, 100];

  // Toggle the add money section
  const handleToggleDrop = () => {
    setIsDrop(!isDrop);
    setAmountToAdd(""); // Reset when closing
  };

  // Handle Quick Select Buttons
  const handleQuickSelect = (amount) => {
    setAmountToAdd(amount.toString());
  };

  // Handle Add Money Dispatch
  const handleAddMoney = () => {
    const finalAmount = Number(amountToAdd);
    
    if (finalAmount > 0) {
      dispatch(ManageWallet(finalAmount));
      // Optional: Reset UI after success
      setAmountToAdd("");
      setIsDrop(false);
    } else {
      alert("Please enter a valid amount");
    }
  };

  return (
    <div className="max-w-md mx-auto m-6 space-y-6">
      {/* Wallet Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
        <div className="flex justify-between items-start mb-10">
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/20">
            <Wallet size={28} />
          </div>
          <button 
            onClick={handleToggleDrop}
            className={`p-2 rounded-full transition-all duration-300 ${
              isDrop ? 'bg-red-500 text-white rotate-90' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
             {isDrop ? <X size={20} /> : <Plus size={20} />}
          </button>
        </div>
        
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">Total Balance</p>
          <div className="flex items-center gap-1">
            <IndianRupee size={32} className="opacity-90" />
            <h1 className="text-5xl font-black tracking-tighter">
              {walletBalance?.toLocaleString('en-IN') || "0"}
            </h1>
          </div>
        </div>
      </div>

      {/* Add Money Section */}
      {isDrop && (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-indigo-50 rounded-lg">
                <PlusCircle size={20} className="text-indigo-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Top Up Wallet</h2>
          </div>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {quickAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handleQuickSelect(amount)}
                className={`py-3 rounded-2xl text-sm font-bold transition-all border-2 ${
                  amountToAdd === amount.toString()
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-gray-50 border-transparent text-gray-600 hover:border-indigo-200"
                }`}
              >
                +{amount}
              </button>
            ))}
          </div>

          {/* Custom Input Area */}
          <div className="space-y-4">
            <div className="relative">
              <label 
                htmlFor="inp" 
                className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block"
              >
                Enter Custom Amount
              </label>
              <div className="flex items-center bg-gray-50 border-2 border-transparent focus-within:border-indigo-500 focus-within:bg-white rounded-2xl px-4 py-4 transition-all group">
                <IndianRupee size={20} className="text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input
                  id="inp"
                  type="number"
                  value={amountToAdd}
                  onChange={(e) => setAmountToAdd(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent w-full outline-none font-bold text-xl text-gray-800 ml-2 placeholder:text-gray-300"
                />
              </div>
            </div>

            <button 
              disabled={!amountToAdd || Number(amountToAdd) <= 0}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg 
                ${!amountToAdd || Number(amountToAdd) <= 0 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none" 
                  : "bg-gray-900 hover:bg-black text-white shadow-gray-200 active:scale-[0.98]"}`}
              onClick={handleAddMoney}
            >
              <CreditCard size={18} />
              Add ₹{amountToAdd || '0'} to Wallet
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomWallet;