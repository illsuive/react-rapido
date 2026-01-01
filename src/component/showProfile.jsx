import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Phone, Mail, Star, Car, Edit3, ChevronRight, Save, X } from 'lucide-react';
import {updateProfileData} from '../store/UserStore'

const UserPart = () => {
  const { name, phone, email } = useSelector((state) => state.user.userData?.details || {});
  const { rating, totalRides } = useSelector((state) => state.user.userStastistics || {});
  
  const [isEditProfile, setIsEditProfile] = useState(false);
  const [formData, setFormData] = useState({ name, phone, email });
  const dispatch = useDispatch();

  const handleSave = () => {
    console.log("Saving data:", formData);
    dispatch(updateProfileData(formData));
    setIsEditProfile(false);
  };

  return (
    <div className="max-w-md mx-auto m-6 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Profile Header Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white">
        <div className="flex justify-between items-start mb-4">
          <div className="relative">
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20">
              <User size={32} className="text-blue-400" />
            </div>
          </div>
          <button 
            onClick={() => setIsEditProfile(!isEditProfile)}
            className={`p-2 rounded-full transition-all ${isEditProfile ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            {isEditProfile ? <X size={18} /> : <Edit3 size={18} />}
          </button>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{name || "User Name"}</h1>
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center gap-1.5 bg-yellow-400/20 px-3 py-1 rounded-lg border border-yellow-400/30">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-bold text-yellow-400">{rating || "0.0"}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-blue-400/20 px-3 py-1 rounded-lg border border-blue-400/30">
              <Car size={12} className="text-blue-400" />
              <span className="text-xs font-bold text-blue-400">{totalRides || "0"} Rides</span>
            </div>
          </div>
        </div>
      </div>

      {/* Conditional Rendering: Edit Form vs Display Cards */}
      {isEditProfile ? (
        <div className="p-6 space-y-4 bg-white animate-in fade-in duration-300">
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">
            Edit Profile Info
          </h2>
          
          {/* Name Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-600 uppercase ml-1">Full Name</label>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
              <User size={18} className="text-gray-400" />
              <input 
                className="bg-transparent w-full text-sm font-semibold outline-none text-gray-800"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter Name"
              />
            </div>
          </div>

          {/* Phone Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-600 uppercase ml-1">Phone Number</label>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
              <Phone size={18} className="text-gray-400" />
              <input 
                className="bg-transparent w-full text-sm font-semibold outline-none text-gray-800"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="Enter Phone"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-blue-600 uppercase ml-1">Email Address</label>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
              <Mail size={18} className="text-gray-400" />
              <input 
                className="bg-transparent w-full text-sm font-semibold outline-none text-gray-800"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter Email"
              />
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-3 bg-white">
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2">
            Contact Details
          </h2>

          {/* Phone Display */}
          <div className="group flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-xl shadow-sm text-gray-500 group-hover:text-blue-600">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Mobile</p>
                <p className="text-sm font-semibold text-gray-800">{phone || "Not provided"}</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>

          {/* Email Display */}
          <div className="group flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-xl shadow-sm text-gray-500 group-hover:text-blue-600">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Email</p>
                <p className="text-sm font-semibold text-gray-800">{email || "Not provided"}</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserPart;