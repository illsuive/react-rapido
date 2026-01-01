import { useSelector } from 'react-redux';
import { 
  Settings, 
  ChevronRight, 
  Bell, 
  ShieldCheck, 
  UserCircle, 
  Globe, 
  LogOut, 
  Moon 
} from 'lucide-react';

const SettingPart = () => {
  // Assuming otherDetails is an array of strings like ['Privacy', 'Notifications']
  const { otherDetails } = useSelector((state) => state.user);

  // Helper to map string values to appropriate icons
  const getIcon = (item) => {
    const val = item.toLowerCase();
    if (val.includes('privacy') || val.includes('security')) return <ShieldCheck size={18} />;
    if (val.includes('notif')) return <Bell size={18} />;
    if (val.includes('account')) return <UserCircle size={18} />;
    if (val.includes('lang')) return <Globe size={18} />;
    return <Settings size={18} />;
  };

  return (
    <div className="max-w-md mx-auto m-6 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-gray-50/50 p-6 border-b border-gray-100 flex items-center gap-3">
        <div className="bg-gray-900 p-2 rounded-xl text-white">
          <Settings size={20} />
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">Settings</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Dynamic Settings from Redux */}
        <section>
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2 mb-3">
            Account Preferences
          </h2>
          <div className="space-y-1">
            {otherDetails && otherDetails.length > 0 ? (
              otherDetails.map((data, index) => (
                <button
                  key={index}
                  className="w-full group flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-gray-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 p-2 rounded-xl transition-colors">
                      {getIcon(data)}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{data}</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500" />
                </button>
              ))
            ) : (
              <p className="text-xs text-gray-400 italic p-4 text-center">No additional settings found</p>
            )}
          </div>
        </section>

        {/* System Settings (Static Example) */}
        <section>
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2 mb-3">
            System
          </h2>
          <div className="space-y-1">
            {/* <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-transparent">
              <div className="flex items-center gap-4">
                <div className="text-gray-400 p-2">
                  <Moon size={18} />
                </div>
                <span className="text-sm font-semibold text-gray-700">Dark Mode</span>
              </div>
              <div className="w-10 h-5 bg-gray-200 rounded-full relative p-1 flex items-center cursor-pointer">
                <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
              </div>
            </div> */}

            <button className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all group">
              <div className="p-2 rounded-xl text-red-400 group-hover:text-red-500 transition-colors">
                <LogOut size={18} />
              </div>
              <span className="text-sm font-bold">Log Out</span>
            </button>
          </div>
        </section>
      </div>

      {/* Footer Branding */}
      {/* <div className="p-6 text-center">
        <p className="text-[10px] font-medium text-gray-300 uppercase tracking-widest">
          App Version 2.4.0 (2025)
        </p>
      </div> */}
    </div>
  );
};

export default SettingPart;