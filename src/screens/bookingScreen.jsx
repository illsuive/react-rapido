import React, { useState } from 'react';
import { useSelector , useDispatch} from 'react-redux';
import {addremaingDetails} from '../store/RideSlice'
import { 
  MapPin, 
  Navigation, 
  Users, 
  Info, 
  ChevronRight, 
  CheckCircle2,
  Car,
  Bike,
  Star
} from 'lucide-react';

const BookingPart = ({setActiveTab}) => {

    const dispatch = useDispatch();

  const { vehicleTypes } = useSelector((state) => state.ride);
  const { initialData } = useSelector((state) => state.user);
  const [selectedId, setSelectedId] = useState(null);
  const [selectVehicle, setSelectVehicle] = useState({
    driverName : "" ,
    type : "",
    amount : null ,
    distance : initialData.distance ,
    pickUp : initialData.pickUp ,
    dropOff : initialData.dropOff ,
  })

   const [LoadingText , setLoadingText] = useState(`Confirm`)

    // console.log(currentRide);
    
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl flex flex-col">
      {/* Header Area: Route Summary */}
      <div className="p-6 bg-slate-900 text-white rounded-b-3xl shadow-lg">
        <h1 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Navigation className="text-blue-400 rotate-45" size={20} />
          Confirm your ride
        </h1>
        
        <div className="relative space-y-4">
          {/* Decorative Line between pins */}
          <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-dashed border-l border-gray-500 border-dashed"></div>
          
          <div className="flex items-center gap-4 relative">
            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center border-4 border-slate-900">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Pickup</p>
              <p className="text-sm font-medium truncate">{initialData.pickUp}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 relative">
            <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center border-4 border-slate-900">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Drop-off</p>
              <p className="text-sm font-medium truncate">{initialData.dropOff}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center bg-slate-800/50 p-3 rounded-xl border border-white/10">
          <span className="text-sm text-slate-300">Total Distance</span>
          <span className="font-bold text-blue-400">{initialData.distance} km</span>
        </div>
      </div>

      {/* Vehicle Selection Area */}
      <div className="flex-1 p-6 bg-gray-50">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Select Ride Type</h2>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <Info size={14} /> Prices include tax
          </span>
        </div>

        <div className="space-y-3">
          {vehicleTypes.map((vehicle, i) => {
            const isSelected = selectedId === i;
            // Calculate total price based on distance
            const totalPrice = (initialData.distance * vehicle.pricePerKm).toFixed(2);

            return (
              <div 
                key={i}
                onClick={() => {
                    setSelectVehicle({
                        ...selectVehicle,
                        driverName : vehicle.driverName ,
                        type : vehicle.label ,
                        amount : totalPrice,
                        
                    })
                    setSelectedId(i);
                    
                }}
                className={`relative overflow-hidden cursor-pointer transition-all duration-200 p-4 rounded-2xl border-2 flex items-center justify-between
                  ${isSelected 
                    ? 'border-blue-600 bg-blue-50 shadow-md ring-1 ring-blue-600' 
                    : 'border-white bg-white hover:border-gray-200 shadow-sm'}`}
              >
                <div className="flex items-center gap-4">
                  {/* Vehicle Icon/Avatar */}
                  <div  className={`p-3 rounded-xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {vehicle.label.toLowerCase().includes('bike') ? <Bike size={24} /> : <Car size={24} />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{vehicle.label}</h3>
                      <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        <Users size={12} className="mr-1" /> {vehicle.seat}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Star size={12} className="text-yellow-500 fill-yellow-500" />
                      Driver: <span className="font-medium text-gray-700">{vehicle.driverName}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-lg font-black ${isSelected ? 'text-blue-700' : 'text-gray-900'}`}>
                    ₹{totalPrice}
                  </p>
                  <p className="text-[10px] text-gray-400 italic">₹{vehicle.pricePerKm}/km</p>
                </div>

                {/* Selection Checkmark */}
                {isSelected && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-blue-600 text-white p-1 rounded-bl-lg">
                      <CheckCircle2 size={12} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Button */}
      <div className="p-6 bg-white border-t border-gray-100">
        <button 
          disabled={selectedId === null}
          onClick={()=>{
            if(selectedId !== null){
            setLoadingText(`Finding nearby drivers....`)
            dispatch(addremaingDetails(selectVehicle))
            setTimeout(()=>{
                setActiveTab('animation')      
            } , 2000 )
            
            }
        }}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all
            ${selectedId !== null 
              ? 'bg-slate-900 text-white shadow-xl active:scale-95' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          {/* Confirm {selectedId !== null && vehicleTypes[selectedId].label} */}
          {LoadingText}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default BookingPart;