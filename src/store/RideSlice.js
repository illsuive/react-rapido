import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  status: 'idle', // 'idle' | 'searching' | 'ongoing' | 'completed' | 'cancelled'
  
  // This object will store EVERYTHING about the active trip
  currentRide: {
    id: uuidv4(),
    pickup: "",
    dropOff: "",
    distance: 0,
    amt: 0,
    status: 'idle',
    driverName: "",
    rating: null,
    vehicleType: "",
    km : 0 
  },

  vehicleTypes: [
    { id: 'bike', seat : 1 , label: 'Bike', pricePerKm: 5 ,driverName: "Suresh Kumar", rating: 4.8, phone: "+91-98765-43210" },
    { id: 'auto', seat : 3 , label: 'Auto', pricePerKm: 10 , driverName: "Ankit Sharma", rating: 4.5, phone: "+91-99887-76655" },
    { id: 'suv', seat : 5 , label: 'SUV', pricePerKm: 25 , driverName: "Abdul Khan", rating: 4.9, phone: "+91-91234-56789"},
    { id: 'seden', seat : 4 , label: 'Seden', pricePerKm: 15  , driverName: "gautam Khan", rating: 3.9, phone: "+91-91224-56789"},
    { id: 'riksaw', seat : 2 , label: 'Riksaw', pricePerKm: 12 , driverName: "Abdul kumar", rating: 2.9, phone: "+91-900034-56789"},
    { id: 'bus', seat : 9 , label: 'Bus', pricePerKm: 20 , driverName: "ajay kumar", rating: 3.8, phone: "+91-912224-56789" },
  ],

  // Dummy list of drivers to "assign" to a ride
  availableDrivers: [
    { driverName: "Suresh Kumar", rating: 4.8, phone: "+91-98765-43210" },
    { driverName: "Ankit Sharma", rating: 4.5, phone: "+91-99887-76655" },
    { driverName: "Abdul Khan", rating: 4.9, phone: "+91-91234-56789" }
  ]
};

const RideSlice = createSlice({
  name: 'ride',
  initialState,
  reducers: {

    // 5 fill current details 
    addremaingDetails : (state , action)=> {
        state.currentRide.pickup = action.payload.pickUp;
        state.currentRide.dropOff = action.payload.dropOff;
        state.currentRide.distance = action.payload.distance;
        state.currentRide.amt = action.payload.amount;
        state.currentRide.status = state.status
        state.currentRide.driverName = action.payload.driverName;
        state.currentRide.vehicleType = action.payload.type;
        state.currentRide.km = action.payload.distance;
    },

    // 6 manage status 
    manageStatus : (state , action) => {
        state.status = action.payload;
    },

    // 7 cancel ride ;

    cancelRide : (state , action) => {
        state.currentRide.status = "cancelled";
    },

    // 7 reset current ride 
    ResetRide : (state , action) => {
        state.currentRide = {
            id: uuidv4(),
            pickup: "",
            dropOff: "",
            distance: 0,
            amt: 0,
            status: 'idle',
            driverName: "",
            rating: null,
            vehicleType: "",
            km : 0 
        }
        state.status = 'idle';
    }


  }
});

export const { addremaingDetails , manageStatus  , cancelRide , ResetRide } = RideSlice.actions;
export default RideSlice.reducer;