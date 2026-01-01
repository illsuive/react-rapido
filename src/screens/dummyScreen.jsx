import { useSelector, useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';
import { 
    Car, CheckCircle, MapPin, Loader2, 
    Phone, MessageSquare, ShieldCheck, XCircle 
} from 'lucide-react';

import { addHistory } from '../store/historySlice'
import { cancelRide, ResetRide } from '../store/RideSlice'
   
const AnimationPart = ({setActiveTab}) => {
    const dispatch = useDispatch();
    const { currentRide } = useSelector((state) => state.ride);
    const [statusIndex, setStatusIndex] = useState(0);

    const driverStatus = [
        { id: 1, text: "Searching for your driver..." },
        { id: 2, text: "Driver Found! On the way." },
        { id: 3, text: "Driver has Arrived!" },
        { id: 4, text: "Enjoy your ride!" },
        { id: 5, text: "Ride Completed!" }
    ];

    useEffect(() => {
        if (statusIndex < driverStatus.length - 1) {
            const timer = setTimeout(() => {
                setStatusIndex((prev) => prev + 1);
            }, 3000); 
            return () => clearTimeout(timer);
        } else if (statusIndex === driverStatus.length - 1) {
            dispatch(addHistory({ ...currentRide, status: 'completed' , rating: Math.floor(Math.random() * 5) + 1 }));
            const timer = setTimeout(() => {
                dispatch(ResetRide());
                setActiveTab('home');
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [statusIndex, currentRide, dispatch, setActiveTab, driverStatus.length]);

    // Condition: Hide cancel button if driver has arrived (Index 2) or later
    const showCancelButton = statusIndex < 2;

    return (
        <div className="max-w-md mx-auto mt-10 flex flex-col items-center justify-center p-8 bg-slate-50 rounded-[40px] shadow-2xl border border-white">
            
            {/* 1. Header Detail */}
            <div className="w-full flex justify-between items-center mb-8 px-2">
                <div className="bg-white px-4 py-1.5 rounded-full shadow-sm border border-gray-100">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">ETA</span>
                    <p className="text-sm font-black text-blue-600">5 - 8 MINS</p>
                </div>
                <div className="bg-white px-4 py-1.5 rounded-full shadow-sm border border-gray-100">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dist</span>
                    <p className="text-sm font-black text-slate-800">{currentRide?.distance || '4.2'} KM</p>
                </div>
            </div>

            {/* 2. Visual Radar Animation */}
            <div className="relative mb-10">
                {statusIndex < 4 && (
                    <>
                        <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-10"></div>
                        <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse opacity-20 scale-150"></div>
                    </>
                )}
                <div className={`relative p-8 rounded-full shadow-2xl z-10 transition-colors duration-700 ${
                    statusIndex === 4 ? "bg-green-500" : "bg-slate-900"
                }`}>
                    {statusIndex === 4 ? (
                        <CheckCircle size={48} className="text-white" />
                    ) : (
                        <Car size={48} className="text-white animate-bounce" />
                    )}
                </div>
            </div>

            {/* 3. Status Text */}
            <div className="text-center space-y-3 mb-8">
                <h2 className="text-2xl font-black text-slate-800 tracking-tight transition-all">
                    {driverStatus[statusIndex].text}
                </h2>
                <p className="text-slate-400 text-sm font-medium">
                    Booking ID: <span className="text-slate-900 font-bold">#RD-{currentRide?.id?.slice(-4) || '8821'}</span>
                </p>
            </div>

            {/* 4. Progress Bar */}
            <div className="flex gap-1.5 mb-10">
                {driverStatus.map((_, i) => (
                    <div 
                        key={i} 
                        className={`h-1.5 w-10 rounded-full transition-all duration-700 ${
                            i <= statusIndex ? "bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.4)]" : "bg-gray-200"
                        }`}
                    />
                ))}
            </div>

            {/* 5. Driver Interaction Bar (Always visible) */}
            <div className="grid grid-cols-3 gap-6 w-full mb-10">
                <button className="flex flex-col items-center gap-2 group">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 group-active:scale-90 transition-transform">
                        <Phone className="text-green-500" size={24} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Call</span>
                </button>
                <button className="flex flex-col items-center gap-2 group">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 group-active:scale-90 transition-transform">
                        <MessageSquare className="text-blue-500" size={24} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Chat</span>
                </button>
                <button className="flex flex-col items-center gap-2 group">
                    <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 group-active:scale-90 transition-transform">
                        <ShieldCheck className="text-orange-500" size={24} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Safety</span>
                </button>
            </div>

            {/* 6. Action Button (Conditional) */}
            <div className="w-full min-h-[56px]">
                {showCancelButton ? (
                    <button 
                        onClick={() => {
                            dispatch(cancelRide());
                            dispatch(addHistory({ ...currentRide, status: 'cancelled' }));
                            dispatch(ResetRide());
                            setActiveTab('home');
                        }}
                        className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors border border-red-100"
                    >
                        <XCircle size={20} />
                        Cancel Ride
                    </button>
                ) : (
                    <div className="text-center p-4 bg-blue-50 rounded-2xl border border-blue-100">
                        <p className="text-blue-700 font-bold text-sm">Ride in Progress - Safety Mode On</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AnimationPart;