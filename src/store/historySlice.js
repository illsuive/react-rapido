import {createSlice} from "@reduxjs/toolkit"

const initialState = [
  {
    id: 'TRIP_002',
    driverName: 'Ramesh Chennithala',
    amt: 450,
    km: 12.2,
    pickup: 'Whitefield, Bangalore',
    dropOff: 'MG Road, Bangalore',
    duration: '45 mins',
    review: 5.0,
    date: '2025-12-28',
    vehicleType: 'SUV',
    status: 'Completed',
  },
  {
    id: 'TRIP_003',
    driverName: 'Anil K.',
    amt: 85,
    km: 3.1,
    pickup: 'HSR Layout, Bangalore',
    dropOff: 'Bellandur, Bangalore',
    duration: '12 mins',
    review: null, // No review for ongoing/cancelled
    date: '2025-12-30',
    vehicleType: 'Bike',
    status: 'Ongoing',
  },
  {
    id: 'TRIP_004',
    driverName: 'Priya Sharma',
    amt: 210,
    km: 6.8,
    pickup: 'Electronic City, Bangalore',
    dropOff: 'BTM Layout, Bangalore',
    duration: '0 mins',
    review: null,
    date: '2025-12-29',
    vehicleType: 'Auto',
    status: 'Cancelled',
  },
  {
    id: 'TRIP_005',
    driverName: 'Vikram Singh',
    amt: 320,
    km: 15.0,
    pickup: 'Hebbal, Bangalore',
    dropOff: 'Yelahanka, Bangalore',
    duration: '35 mins',
    review: 4.2,
    date: '2025-12-27',
    vehicleType: 'Car',
    status: 'Completed',
  },
  {
    id: 'TRIP_006',
    driverName: 'Mohammed Zaid',
    amt: 120,
    km: 5.4,
    pickup: 'Kalyan Nagar, Bangalore',
    dropOff: 'Manyata Tech Park, Bangalore',
    duration: '18 mins',
    review: 3.8,
    date: '2025-12-26',
    vehicleType: 'Auto',
    status: 'Completed',
  },
  {
    id: 'TRIP_007',
    driverName: 'Sunita Rao',
    amt: 0,
    km: 0.5,
    pickup: 'Jayanagar, Bangalore',
    dropOff: 'JP Nagar, Bangalore',
    duration: '2 mins',
    review: null,
    date: '2025-12-30',
    vehicleType: 'Bike',
    status: 'Pending',
  }
]

const HistorySlice = createSlice({
    name: 'history',
    initialState,
    reducers : {
      addHistory : (state , action) => {
        state.push(action.payload);
      }
    }

})

export default HistorySlice.reducer;
export const {addHistory} = HistorySlice.actions;