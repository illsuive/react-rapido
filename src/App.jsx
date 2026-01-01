import React, { useState } from 'react';
import { Home, Calendar, History, User } from 'lucide-react';
import ProfileScreen from './screens/profile.jsx';
import HomePart from './screens/homeScreen.jsx';
import HistoryPart from './screens/historyScreen.jsx';
import BookingPart from './screens/bookingScreen.jsx';
import { useSelector } from 'react-redux';
import AnimationPart from  './screens/dummyScreen.jsx';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const {status} = useSelector((state) => state.ride); 
  let tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'history', icon: History, label: 'History' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  if(status == "searching"){
    tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'bookings', icon: Calendar, label: 'Bookings' },
    { id: 'history', icon: History, label: 'History' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content Area */}
      <main className="pb-24">
        {/* Navigation Logic */}
        {activeTab === 'home' && <HomePart setActiveTab={setActiveTab} />}
        {activeTab === 'bookings' && <BookingPart setActiveTab={setActiveTab} />}
        {activeTab === 'history' && <HistoryPart />}
        {activeTab === 'profile' && <ProfileScreen />}
        {activeTab === 'animation' && <AnimationPart setActiveTab={setActiveTab} />}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-3 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-1 group outline-none"
              >
                <div 
                  className={`p-2 rounded-2xl transition-all duration-300 ${
                    isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110' 
                    : 'text-gray-400 hover:bg-gray-100 group-active:scale-90'
                  }`}
                >
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span 
                  className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
                    isActive ? 'text-indigo-600' : 'text-gray-400'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;