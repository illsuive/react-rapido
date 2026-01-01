import { useSelector, useDispatch } from 'react-redux';
import { MapPin, Home, Briefcase, Trash2, Clock, ChevronRight , PlusCircle } from 'lucide-react';
import { RemoveLocation } from '../store/UserStore';

const LocationPart = () => {
    const dispatch = useDispatch();

  const { savedPlaces } = useSelector((state) => state.user);

  // Helper function to return the right icon based on location type
  const getIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'home': return <Home size={18} />;
      case 'work': return <Briefcase size={18} />;
      default: return <Clock size={18} />;
    }
  };

  const handleRemove = (id) => {
    dispatch(RemoveLocation(id));
  };

  return (
    <div className="max-w-md mx-auto m-6 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
            <MapPin size={22} />
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Saved Locations</h1>
        </div>
        <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">
          {savedPlaces?.length || 0} Places
        </span>
      </div>

      {/* Locations List */}
      <div className="p-4 space-y-3">
        {savedPlaces && savedPlaces.length > 0 ? (
          savedPlaces.map((data, index) => (
            <div 
              key={index} 
              className="group flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md hover:ring-1 hover:ring-gray-100 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                {/* Icon Circle */}
                <div className="bg-white p-3 rounded-full shadow-sm text-gray-500 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                  {getIcon(data.type)}
                </div>

                {/* Text Content */}
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                    {data.type}
                  </span>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                    {data.address}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleRemove(data.id)}
                  className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                  title="Remove Location"
                >
                  <Trash2 size={16} />
                </button>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </div>
          ))
        ) : (
          <div className="py-10 text-center">
            <p className="text-gray-400 text-sm italic">No saved locations yet.</p>
          </div>
        )}
      </div>

      {/* Footer / Add Action */}
      {/* <div className="p-6 pt-0">
        <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 text-sm font-bold hover:border-blue-400 hover:text-blue-500 transition-all flex items-center justify-center gap-2">
          <PlusCircle size={18} />
          Add New Location
        </button>
      </div> */}
    </div>
  );
};

export default LocationPart;