import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-serif text-3xl font-bold text-primary">Forever</div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#features" className="hover:text-accent transition-colors">Features</a>
            <a href="#success" className="hover:text-accent transition-colors">Success Stories</a>
            <a href="#plans" className="hover:text-accent transition-colors">Plans</a>
          </div>
          <div className="flex space-x-4">
            <Link to="/login" className="text-primary font-medium hover:text-accent transition-colors flex items-center">Log In</Link>
            <Link to="/register" className="btn-primary">Register Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 flex flex-col items-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FAF7F2] via-[#E8E1D5] to-[#FAF7F2]"></div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight"
        >
          Find Your <span className="text-accent italic">Perfect Match</span> in a Modern World
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl"
        >
          Join millions of verified profiles from over 200 communities. Experience a premium, secure, and intuitive way to meet your life partner.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-12 bg-surface p-4 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 w-full max-w-4xl"
        >
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Looking for</label>
            <select className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent">
              <option>Bride</option>
              <option>Groom</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Age</label>
            <div className="flex gap-2 items-center">
              <input type="number" placeholder="22" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent" />
              <span>to</span>
              <input type="number" placeholder="35" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent" />
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Religion</label>
            <select className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent">
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
              <option>Sikh</option>
              <option>Other</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="btn-accent w-full md:w-auto h-12">Search Matches</button>
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section id="features" className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
          <div>
            <div className="text-4xl font-serif font-bold text-accent mb-2">50L+</div>
            <div className="text-sm uppercase tracking-wider opacity-80">Verified Profiles</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-accent mb-2">5L+</div>
            <div className="text-sm uppercase tracking-wider opacity-80">Happy Marriages</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-accent mb-2">200+</div>
            <div className="text-sm uppercase tracking-wider opacity-80">Communities</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-accent mb-2">15+</div>
            <div className="text-sm uppercase tracking-wider opacity-80">Years of Trust</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="success" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Your Journey to Forever</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Finding your life partner is a journey. We make every step secure, enjoyable, and meaningful.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {['Create Profile', 'Get Matches', 'Connect', 'Get Married'].map((step, idx) => (
              <motion.div 
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="card text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary text-2xl font-serif font-bold">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step}</h3>
                <p className="text-sm text-gray-500">Sign up and build your premium profile with verified details.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="plans" className="bg-textMain text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="font-serif text-3xl font-bold text-accent mb-6">Forever</div>
          <p className="text-sm opacity-60">© 2026 Forever Matrimonial. A Premium Matchmaking Experience.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
