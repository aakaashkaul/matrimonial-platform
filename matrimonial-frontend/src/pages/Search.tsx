import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Filter, Star, Heart, User } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useNavigate, Link } from 'react-router-dom';

const Search = () => {
  const { token, logout } = useAuthStore();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [religion, setReligion] = useState('');
  const [location, setLocation] = useState('');

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (minAge) query.append('minAge', minAge);
      if (maxAge) query.append('maxAge', maxAge);
      if (religion && religion !== 'All') query.append('religion', religion);
      if (location) query.append('location', location);

      const response = await fetch(`http://localhost:5000/api/profiles/search?${query.toString()}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) {
        if (response.status === 401) {
          logout();
          navigate('/login');
        }
        throw new Error('Failed to fetch search results');
      }
      const data = await response.json();
      setProfiles(data.profiles);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [token, navigate, logout, minAge, maxAge, religion, location]);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchProfiles();
  }, [token, navigate, fetchProfiles]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProfiles();
  };

  const handleClearFilters = () => {
    setMinAge('');
    setMaxAge('');
    setReligion('');
    setLocation('');
    // After states clear, useEffect will trigger a fetch because dependencies change (if we wanted auto-fetch),
    // but since we tied it to a button, we just call fetchProfiles in a timeout or let useEffect handle it.
    // Actually, useEffect will auto-trigger because fetchProfiles is a dependency and it's wrapped in useCallback 
    // with the filter states as dependencies! This is great.
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-surface border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-serif text-2xl font-bold text-primary">Forever</div>
          <div className="flex space-x-6 text-sm font-medium">
            <Link to="/dashboard" className="text-gray-600 hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/search" className="text-primary border-b-2 border-primary pb-1">Search</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <aside className="md:col-span-1 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <Filter className="w-5 h-5" /> Filters
            </h2>
            <button onClick={handleClearFilters} className="text-sm text-accent">Clear all</button>
          </div>

          <form onSubmit={handleApplyFilters} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Age</label>
              <div className="flex gap-2">
                <input type="number" value={minAge} onChange={(e) => setMinAge(e.target.value)} placeholder="Min" className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm" />
                <input type="number" value={maxAge} onChange={(e) => setMaxAge(e.target.value)} placeholder="Max" className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Religion</label>
              <select value={religion} onChange={(e) => setReligion(e.target.value)} className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm">
                <option value="All">All</option>
                <option value="Hindu">Hindu</option>
                <option value="Muslim">Muslim</option>
                <option value="Christian">Christian</option>
                <option value="Sikh">Sikh</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or State" className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm" />
            </div>

            <button type="submit" className="w-full btn-primary py-2 text-sm">Apply Filters</button>
          </form>
        </aside>

        <main className="md:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-serif font-bold text-primary">Your Matches <span className="text-gray-400 text-lg ml-2">{profiles.length} found</span></h1>
          </div>

          {loading ? (
             <div className="text-center py-10">Loading profiles...</div>
          ) : profiles.length === 0 ? (
             <div className="text-center py-10 text-gray-500 bg-surface rounded-xl p-8">
               <Heart className="w-12 h-12 mx-auto text-gray-300 mb-4" />
               <p>No matches found yet with these filters.</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profiles.map((profile, idx) => (
                <motion.div 
                  key={profile.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                >
                  <div className="h-64 bg-gray-200 relative flex items-center justify-center">
                    <User className="w-20 h-20 text-gray-400" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-bold text-xl flex items-center gap-2">
                        {profile.fullName}
                      </h3>
                      <p className="text-sm opacity-90">{profile.gender} • {profile.height} cm</p>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <p><strong>Religion:</strong> {profile.religion}</p>
                      <p><strong>Profession:</strong> {profile.occupationType}</p>
                      <p><strong>Location:</strong> {profile.workLocation || 'Not specified'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => alert('Interest sent successfully!')} className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-medium flex justify-center items-center gap-2 hover:bg-opacity-90 transition-colors">
                        <Heart className="w-4 h-4" /> Connect
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Search;
