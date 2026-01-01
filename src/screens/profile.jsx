import UserProfile from '../component/showProfile.jsx';
import CustomWallent from '../component/customWallet.jsx'
import LocationPart from '../component/location.jsx'
import SettingPart from '../component/setting.jsx'

const ProfileScreen = () => {
    return (
        <div className="min-h-screen bg-gray-50/50 pb-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
                    
                    {/* Left Column: User Profile and Wallet (Primary Focus) */}
                    <div className="lg:col-span-5 space-y-6">
                        <section className="transform transition-all duration-500 hover:translate-y-[-4px]">
                            <UserProfile />
                        </section>
                        
                        <section className="transform transition-all duration-500 hover:translate-y-[-4px]">
                            <CustomWallent />
                        </section>
                    </div>

                    {/* Right Column: Locations and Settings (Secondary Actions) */}
                    <div className="lg:col-span-7 space-y-6">
                        <section className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100">
                            <LocationPart />
                        </section>
                        
                        <section className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100">
                            <SettingPart />
                        </section>
                    </div>

                </div>

                {/* Footer Section */}
                {/* <div className="mt-12 text-center">
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-[0.3em]">
                        Powered by Gemini Ride-Hailing
                    </p>
                </div> */}
            </div>
        </div>
    )
}

export default ProfileScreen;