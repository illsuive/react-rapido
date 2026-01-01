import { useSelector } from 'react-redux';
import {
  History,
  IndianRupee,
  Route,
  Star,
  Calendar,
  Car,
  Clock,
  User,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';

const HistoryPart = () => {
  const [filter, setFilter] = useState('all');
  const HistoryData = useSelector((state) => state.history || []);
  
  const totalRides = HistoryData.length;
  const TotalSpent = HistoryData.reduce((acc, curr) => acc + (curr.amt || 0), 0);
  const TotalDistance = HistoryData.reduce((acc, curr) => acc + (curr.km || 0), 0);
  const AvgRating = HistoryData.reduce((acc, curr) => acc + (curr.review || 0), 0);
  const avgRating = totalRides > 0 ? AvgRating / totalRides : 0;

  const filteredData = HistoryData.filter(item => 
    filter === 'all' ? true : item.status?.toLowerCase() === filter.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Responsive Header Dashboard */}
      <div className="bg-slate-900 pt-10 pb-20 mb-10 px-4 sm:px-8 rounded-b-[2rem] md:rounded-b-[4rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-20 -mt-20 blur-3xl hidden sm:block"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3 tracking-tight">
                <div className="p-2 bg-indigo-500/20 rounded-lg backdrop-blur-md">
                  <History className="w-6 h-6 md:w-8 md:h-8 text-indigo-400" />
                </div>
                Ride History
              </h1>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mt-2 ml-1">Activity Overview</p>
            </div>
            <div className="hidden md:block bg-white/10 px-4 py-2 rounded-2xl border border-white/10 text-white font-bold text-sm">
              Total Spent: ₹{Number(TotalSpent).toFixed(2)}
            </div>
          </div>

          {/* Stats Grid: 2 columns on mobile, 4 on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {[
              { label: 'Total Rides', val: totalRides, icon: Car, color: 'text-blue-400', bg: 'bg-blue-500/10' },
              { label: 'Total Spent', val: `₹${TotalSpent}`, icon: IndianRupee, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              { label: 'Distance', val: `${Math.round(TotalDistance)} km`, icon: Route, color: 'text-violet-400', bg: 'bg-violet-500/10' },
              { label: 'Avg Rating', val: avgRating.toFixed(1), icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/10' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-xl md:text-2xl font-black text-white mt-1">{stat.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Tabs Container */}
      <div className="max-w-6xl mx-auto -mt-8  px-4 sm:px-8 flex justify-center">
        <div className="flex p-1.5 bg-white shadow-xl shadow-slate-200/50 rounded-2xl border border-slate-100 w-full md:max-w-md">
          {['all', 'completed', 'cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-1 py-3 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${
                filter === tab 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Ride List Container */}
      <div className="max-w-6xl mx-auto mt-8 px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredData.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
              <History className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No rides found in {filter}</p>
            </div>
          ) : (
            filteredData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-100 p-3 rounded-2xl text-slate-600">
                        <Car className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-black text-slate-800 tracking-tight text-lg">{item.vehicleType}</h3>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-slate-900">₹{item.amt}</div>
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter mt-1 ${
                        item.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Route Information */}
                  <div className="relative pl-6 space-y-4 mb-6 border-l-2 border-dashed border-slate-100 ml-3">
                    <div>
                      <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-emerald-500 bg-white shadow-md"></div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Pickup</p>
                      <p className="text-sm font-semibold text-slate-700 line-clamp-1">{item.pickup}</p>
                    </div>
                    <div>
                      <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full border-2 border-rose-500 bg-white shadow-md"></div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Drop-off</p>
                      <p className="text-sm font-semibold text-slate-700 line-clamp-1">{item.dropOff}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Meta Bar */}
                <div className="grid grid-cols-3 pt-5 border-t border-slate-50 gap-2">
                  <div className="text-center md:text-left">
                     <div className="flex items-center justify-center md:justify-start gap-1.5 text-slate-600">
                        <Route className="w-3.5 h-3.5" />
                        <span className="text-xs font-black">{item.km} km</span>
                     </div>
                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Distance</p>
                  </div>
                  <div className="text-center px-1 border-x border-slate-50">
                     <div className="flex items-center justify-center gap-1.5 text-slate-600">
                        <User className="w-3.5 h-3.5" />
                        <span className="text-xs font-black truncate max-w-[60px]">{item.driverName}</span>
                     </div>
                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Driver</p>
                  </div>
                  <div className="flex flex-col items-center md:items-end">
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-black text-amber-700">{item.review || 'N/A'}</span>
                      </div>
                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">Rating</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPart;