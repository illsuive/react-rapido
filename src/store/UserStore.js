import {createSlice} from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid';

const initialState = {
   savedPlaces: [
    {type : 'Home', address: '123 Main St, Hometown, USA' , id : uuidv4()},
    {type : 'Work', address: '456 Office Rd, Worktown, USA' ,  id : uuidv4()},
    {type : 'Gym', address: '789 Fitness Ave, Sportstown, USA' , id : uuidv4()},
    ],
    userStastistics : {
        rating : 4.5,
        totalRides : 120,
        favoriteDrivers : ['John Doe', 'Jane Smith', 'Mike Johnson'],
        saved : 2.7 ,
    },
    TotalRides: [
        {
        id: uuidv4(),
        type: "Comfort",
        pickUp: "123 Main Street",
        dropOff: "456 Business Ave",
        status: "Completed",
        km: 8.4,
        amount: 120.0,
        ratingGiven: 5,     // rating user gave for this ride
        },
        {
        id: uuidv4(),
        type: "Premium",
        pickUp: "22 Market Road",
        dropOff: "9 Tech Park Lane",
        status: "Completed",
        km: 15.2,
        amount: 260.5,
        ratingGiven: 4,
        },
        {
        id: uuidv4(),
        type: "XL",
        pickUp: "17 River View Apartments",
        dropOff: "Central City Mall",
        status: "Cancelled",
        km: 5.7,
        amount: 0,
        ratingGiven: null,  // no rating for cancelled ride
        },
        {
        id: uuidv4(),
        type: "Comfort",
        pickUp: "Airport Terminal 3",
        dropOff: "Grand Plaza Hotel",
        status: "Ongoing",
        km: 12.9,
        amount: 190.75,
        ratingGiven: null,  // rating will come after completion
        },
        {
        id: uuidv4(),
        type: "Bike",
        pickUp: "Sunrise Residency Block A",
        dropOff: "Metro Station Gate 2",
        status: "Completed",
        km: 3.1,
        amount: 55.0,
        ratingGiven: 5,
        },
        {
        id: uuidv4(),
        type: "Auto",
        pickUp: "City Library",
        dropOff: "Green Park",
        status: "Completed",
        km: 4.6,
        amount: 70.25,
        ratingGiven: 4,
        },
        {
        id: uuidv4(),
        type: "Comfort",
        pickUp: "45 Hilltop Colony",
        dropOff: "Downtown Office Tower",
        status: "Scheduled",
        km: 10.3,
        amount: 0,
        ratingGiven: null,
        },
    ],
    userData : {
        details : {
            name : 'Gautam butola',
            phone : '+1234567890',
            email : 'gautam@example.com',
            walletBalance : 45.50,
            // Totaldistance  :  TotalRides.reduce((total, ride) => total + ride.km, 0) || 140,
        }
    },
    otherDetails : ["notification" , "Payment methods" , "Safety" , "Preferences" , "Help & Support"],
    initialData : {
        name : 'Gautam butola',
        phone : '+1234567890',
        email : 'gautam@example.com',
        distance : 0,
        pickUp : '',
        dropOff : '',
    }
    
};

const UserSlice = createSlice({
    name: 'user',
    initialState,
    reducers : {
       
//  ***********************************************************************************
       updateUserStastistics : (state , action) => {
        state.userStastistics = {
            ...state.userStastistics,
            totalRides : state.userStastistics.totalRides + 1,
            saved : state.userStastistics.saved + action.payload
        }
       },
// pass increment/decrement     
       updateWalletBalance : (state , action) => {
        let currentBalance = state.userData.details.walletBalance;
        if(action.type === "increment"){
            currentBalance = currentBalance + action.payload;
        }
        else if(action.type === "decrement"){
            if(currentBalance >= action.payload){
                currentBalance = currentBalance - action.payload;
        }
        
       }

    },
    updateProfileData : (state , action) => {
        state.userData.details = {
            ...state.userData.details,
            ...action.payload
        }
    },
    ManageWallet : (state , action) => {
        let currentBalance = state.userData.details.walletBalance;
        currentBalance = currentBalance + action.payload;
        state.userData.details.walletBalance = currentBalance;
    },
    RemoveLocation : (state , action) => {
        const locationId = action.payload;
        state.savedPlaces = state.savedPlaces.filter(location => location.id !== locationId);
    },
    currentAddressAdd  : (state , action) => { 
        state.initialData.pickUp = action.payload.pickUpLocation;
        state.initialData.dropOff = action.payload.quickDestination;
        state.initialData.distance = Math.floor(Math.random() * 10) + 1;

    }
    
}
    
});

export default UserSlice.reducer;
export const {updateUserStastistics , updateWalletBalance , updateProfileData , currentAddressAdd , ManageWallet , RemoveLocation} = UserSlice.actions;