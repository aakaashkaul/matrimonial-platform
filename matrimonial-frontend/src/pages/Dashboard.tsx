import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Heart, Bell, ShieldCheck, MapPin, Briefcase, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard = () => {
  const { token, logout, user: authUser } = useAuthStore();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/profiles/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) {
          if (response.status === 401) {
            logout();
            navigate('/login');
          }
          throw new Error('Failed to fetch profile');
        }
        const data = await response.json();
        setProfile(data.profile);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-surface border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-serif text-2xl font-bold text-primary">Forever</div>
          <div className="flex items-center space-x-6">
            <Link to="/search" className="text-gray-600 hover:text-primary transition-colors font-medium">Search Matches</Link>
            <Bell className="w-5 h-5 text-gray-500 cursor-pointer hover:text-primary transition-colors" />
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-500">
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
              {profile?.fullName?.charAt(0) || 'U'}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        <aside className="md:col-span-3 space-y-2">
          <div className="card mb-6 text-center">
            <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 border-4 border-white shadow-md flex items-center justify-center text-gray-400">
              <User className="w-10 h-10" />
            </div>
            <h2 className="font-bold text-xl">{profile?.fullName || 'User'}</h2>
            <p className="text-sm text-gray-500">ID: FRV-{profile?.id?.slice(0,6)}</p>
            <div className="mt-4 inline-flex items-center space-x-1 text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Profile</span>
            </div>
          </div>
        </aside>

        <main className="md:col-span-9 space-y-6">
          <div className="card bg-gradient-to-br from-primary to-[#2a507a] text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Profile Completion</h3>
              <span className="font-bold text-accent">85%</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-accent rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-sm text-white/80 flex items-center">
              Add your family details to get 2x more matches. <button onClick={() => alert('Feature coming soon!')} className="underline ml-2 text-white">Add now</button>
            </p>
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <h3 className="font-serif font-bold text-2xl text-primary">Personal Information</h3>
              <button onClick={() => alert('Edit mode activated.')} className="text-accent text-sm font-medium hover:underline">Edit</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">{profile?.workLocation || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Briefcase className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Profession</p>
                  <p className="font-medium">{profile?.occupationType || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Religion & Community</p>
                  <p className="font-medium">{profile?.religion || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Diet</p>
                  <p className="font-medium">{profile?.diet || 'Not specified'}</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
