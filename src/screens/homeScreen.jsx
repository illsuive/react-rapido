import DestinationPart from '../homeComponent/destination.jsx'
import { useSelector , useDispatch } from 'react-redux';
import {ResetRide} from '../store/RideSlice.js'

const HomePart = ({setActiveTab}) => {
    const dispatch = useDispatch();
    // const {currentRide} = useSelector((state)=>state.ride)
    // dispatch(ResetRide())
    // console.log(currentRide)

    return (
        <div>
            <DestinationPart setActiveTab={setActiveTab} />  
        </div>
    )    
}

export default HomePart;