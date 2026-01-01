import {configureStore} from '@reduxjs/toolkit';
import UserSlice from './UserStore';
import HistorySlice from './historySlice'
import RideSlice from './RideSlice';

const store = configureStore({
    reducer: {
        user: UserSlice,
        history : HistorySlice ,
        ride : RideSlice
    }
})

export default store;