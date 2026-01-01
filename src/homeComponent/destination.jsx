import { useSelector , useDispatch } from 'react-redux';
import { 
    House, BriefcaseBusiness, Dumbbell, Search, MapPin, 
    IndianRupee, Star, Car, Bookmark, Clock, 
    ChevronRight, Navigation, Bell, Settings, Map as MapIcon, Globe 
} from 'lucide-react';
import { useState } from 'react';
import { manageStatus  } from '../store/RideSlice'
import {currentAddressAdd } from '../store/UserStore'

const DestinationPart = ({setActiveTab}) => {
    const dispatch = useDispatch();
    
    const [quickDestination, setQuickDestination] = useState("");
    const [pickUpLocation, setPickUpLocation] = useState("");

    // console.log(x);
    
    const { name, walletBalance } = useSelector((state) => state.user?.userData?.details || {});
    const { totalRides, rating, saved } = useSelector((state) => state.user?.userStastistics || {});
    const { savedPlaces = [] } = useSelector((state) => state.user || {});

    const hours = new Date().getHours();
    const greeting = hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";

    const handleQuickAccess = (type) => {
      
        const destination = savedPlaces.find((data) => data.type.toLowerCase() === type.toLowerCase());
          if(!destination){
            alert(`${type} is deleted from saved places`)
            return;
        }
        if (destination) setQuickDestination(destination.address);
    }

    return (
        // Changed to flex-col for mobile, lg:flex-row for desktop
        // h-screen is only strictly enforced on desktop
        <div className="flex flex-col lg:flex-row lg:h-screen w-full bg-[#F8FAFC] lg:overflow-hidden font-sans">
            
            {/* --- LEFT SIDE: ACTIONS & BOOKING --- */}
            <div className="w-full lg:w-[60%] h-full flex flex-col p-5 md:p-8 overflow-y-auto no-scrollbar border-b lg:border-b-0 lg:border-r border-slate-200">
                {/* --- TOP APP BAR --- */}
                <header className="flex justify-between items-center mb-8 lg:mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-200 rotate-3">
                            <Navigation size={20} className="md:w-6 md:h-6" fill="currentColor" />
                        </div>
                        <div>
                            <h2 className="text-lg md:text-xl font-black text-slate-800 tracking-tight leading-none">RapidRide</h2>
                            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Premium Mobility</p>
                        </div>
                    </div>
                    
                    <div onClick={()=>{setActiveTab('profile')}} className="flex items-center gap-3 md:gap-4">
                        <div className="bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2 md:gap-3">
                            <div className="bg-emerald-500 p-1 md:p-1.5 rounded-lg">
                                <IndianRupee size={12} className="text-white md:w-3.5 md:h-3.5" />
                            </div>
                            <button  className="font-bold text-slate-700 text-sm md:text-base">₹{walletBalance || 0}</button>
                        </div>
                        <button className="p-2.5 md:p-3 rounded-2xl bg-white border border-slate-100 text-slate-400 hover:text-indigo-600 transition-all">
                            <Bell size={18} className="md:w-5 md:h-5" />
                        </button>
                    </div>
                </header>

                {/* --- WELCOME HERO --- */}
                <section className="mb-6 lg:mb-8">
                    <p className="text-indigo-500 font-bold text-xs md:text-sm uppercase tracking-widest mb-1 md:mb-2">{greeting}</p>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">
                        Where to, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">{name?.split(' ')[0] || "Traveler"}?</span>
                    </h1>
                </section>

                {/* --- STATS ROW --- */}
                <section className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6 mb-8 lg:mb-10">
                    {[
                        { icon: <Car size={20}/>, label: "Rides", value: totalRides, color: "bg-blue-50 text-blue-600" },
                        { icon: <Star size={20}/>, label: "Rating", value: rating, color: "bg-amber-50 text-amber-600" },
                        { icon: <Bookmark size={20}/>, label: "Saved", value: saved, color: "bg-rose-50 text-rose-600" }
                    ].map((stat, i) => (
                        <div key={i} className="flex-1 min-w-[100px] bg-white p-4 md:p-5 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-3 md:gap-4">
                            <div className={`${stat.color} p-2 md:p-3 rounded-xl md:rounded-2xl`}>{stat.icon}</div>
                            <div>
                                <p className="text-lg md:text-xl font-black text-slate-800 leading-none">{stat.value || 0}</p>
                                <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase mt-1">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* --- BOOKING INTERFACE --- */}
                <section className="bg-white rounded-[2rem] md:rounded-[3rem] p-5 md:p-8 shadow-2xl shadow-indigo-100/50 border border-white mb-8 lg:mb-10">
                    <div className="space-y-4 md:space-y-6 relative">
                        {/* Vertical line hidden or adjusted for mobile if needed */}
                        <div className="absolute left-[23px] md:left-[27px] top-10 bottom-10 w-[2px] bg-gradient-to-b from-emerald-400 via-slate-100 to-rose-400 opacity-50 md:opacity-100"></div>
                        
                        <div className="flex items-center gap-4 md:gap-6 group">
                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-emerald-50 flex items-center justify-center z-10 shrink-0">
                                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald-500 ring-4 md:ring-8 ring-emerald-100"></div>
                            </div>
                            <div className="flex-1">
                                <label className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase ml-1">Current Location</label>
                                <input 
                                    type="text" 
                                    value={pickUpLocation}
                                    onChange={(e) => setPickUpLocation(e.target.value)}
                                    placeholder="Enter pickup point..." 
                                    className="w-full bg-transparent border-b-2 border-slate-50 py-1 md:py-2 outline-none text-base md:text-lg font-bold text-slate-700 focus:border-indigo-500 transition-all placeholder:text-slate-300"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 md:gap-6 group">
                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-rose-50 flex items-center justify-center z-10 shrink-0">
                                <MapPin className="text-rose-500" size={20} />
                            </div>
                            <div className="flex-1">
                                <label className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase ml-1">Destination</label>
                                <input 
                                    type="text" 
                                    value={quickDestination}
                                    onChange={(e) => setQuickDestination(e.target.value)}
                                    placeholder="Enter destination..." 
                                    className="w-full bg-transparent border-b-2 border-slate-50 py-1 md:py-2 outline-none text-base md:text-lg font-bold text-slate-700 focus:border-indigo-500 transition-all placeholder:text-slate-300"
                                />
                            </div>
                        </div>
                    </div>

                    <button onClick={()=>{
                        if(pickUpLocation && quickDestination){
                            dispatch(currentAddressAdd({pickUpLocation , quickDestination}))
                             setActiveTab('bookings')
                             dispatch(manageStatus("searching"))
                        }
                       }} 
                     className="w-full mt-8 md:mt-10 bg-slate-900 hover:bg-black text-white py-4 md:py-6 rounded-2xl md:rounded-3xl font-black text-lg md:text-xl flex items-center justify-center gap-3 md:gap-4 transition-all hover:shadow-2xl hover:shadow-indigo-200 active:scale-[0.99]">
                        <Search size={20} strokeWidth={3}  />
                        Find Rides
                    </button>
                </section>

                {/* --- QUICK ACTIONS --- */}
                <section className="mb-6 lg:mb-0">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2">Quick Shortcuts</h3>
                    {/* Horizontal scroll for buttons on mobile */}
                    <div className="flex gap-3 md:gap-4 overflow-x-auto pb-4 no-scrollbar">
                        {[
                            { icon: <House size={20}/>, label: "Home", color: "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200" },
                            { icon: <BriefcaseBusiness size={20}/>, label: "Work", color: "hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200" },
                            { icon: <Dumbbell size={20}/>, label: "Gym", color: "hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200" },
                        ].map((item, i) => (
                            <button 
                                key={i} 
                                onClick={() => handleQuickAccess(item.label)}
                                className={`flex-1 min-w-[120px] md:min-w-0 flex items-center justify-center gap-3 bg-white border border-slate-100 p-4 md:p-5 rounded-2xl md:rounded-[2rem] font-bold text-sm md:text-base text-slate-600 transition-all shadow-sm ${item.color}`}
                            >
                                {item.icon}
                                {item.label}
                            </button>
                        ))}
                    </div>
                </section>
            </div>

            {/* --- RIGHT SIDE: RECENT ACTIVITY --- */}
            <div className="w-full lg:w-[40%] h-full bg-white flex flex-col p-6 md:p-10 relative overflow-hidden">
                {/* Decorative Background Element (Desktop Only) */}
                <div className="hidden lg:block absolute top-[-10%] right-[-10%] w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
                
                <div className="relative z-10 mb-6 md:mb-8 flex items-center justify-between">
                    <h3 className="text-xl md:text-2xl font-black text-slate-800">Recent Activity</h3>
                    <div className="flex gap-2">
                        <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"><MapIcon size={18}/></button>
                        <button className="p-2 bg-slate-900 rounded-lg text-white shadow-lg" onClick={()=>{setActiveTab("history")}}><Clock size={18}/></button>
                    </div>
                </div>

                {/* --- SAVED PLACES LIST --- */}
                <div className="relative z-10 flex-1 overflow-y-auto pr-1 no-scrollbar space-y-3 md:space-y-4">
                    {savedPlaces.length > 0 ? (
                        savedPlaces.map((data, index) => (
                            <button 
                                key={index}
                                onClick={() => setQuickDestination(data.address)}
                                className="w-full group flex items-start gap-4 md:gap-5 p-4 md:p-6 rounded-2xl md:rounded-[2.5rem] bg-[#F8FAFC] border border-transparent hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300"
                            >
                                <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-sm text-slate-400 group-hover:text-indigo-600 transition-colors shrink-0">
                                    <MapPin size={20} className="md:w-6 md:h-6" />
                                </div>
                                <div className="text-left flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-base md:text-lg font-black text-slate-800 group-hover:text-indigo-600 truncate mr-2">{data.type || "Favorite"}</p>
                                        <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-all shrink-0" />
                                    </div>
                                    <p className="text-xs md:text-sm text-slate-400 font-medium leading-relaxed truncate">{data.address}</p>
                                </div>
                            </button>
                        ))
                    ) : (
                        <div className="h-48 lg:h-full flex flex-col items-center justify-center text-center p-6 md:p-10 bg-slate-50 rounded-3xl md:rounded-[3rem] border-2 border-dashed border-slate-200">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                                <Globe size={28} className="text-slate-200" />
                            </div>
                            <p className="text-sm md:text-base text-slate-400 font-bold">No recent locations found.<br/>Start exploring today!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DestinationPart;