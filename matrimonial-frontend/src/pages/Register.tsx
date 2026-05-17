import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const steps = [
  { id: 1, title: 'Account Details' },
  { id: 2, title: 'Personal Info' },
];

const Register = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '', password: '',
    fullName: '', gender: 'MALE', dob: ''
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep(p => Math.min(p + 1, steps.length));
  const prevStep = () => setCurrentStep(p => Math.max(p - 1, 1));

  const handleSubmit = async () => {
    setError('');
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
          gender: formData.gender.toUpperCase(),
          dateOfBirth: formData.dob
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || data.errors?.[0]?.message || 'Registration failed');
      }

      setAuth(data.token, data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to register');
    }
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" value={formData.email} onChange={e => updateForm('email', e.target.value)} className="w-full p-3 bg-gray-50 border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input type="password" value={formData.password} onChange={e => updateForm('password', e.target.value)} className="w-full p-3 bg-gray-50 border rounded-xl" />
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input type="text" value={formData.fullName} onChange={e => updateForm('fullName', e.target.value)} className="w-full p-3 bg-gray-50 border rounded-xl" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select value={formData.gender} onChange={e => updateForm('gender', e.target.value)} className="w-full p-3 bg-gray-50 border rounded-xl">
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <input type="date" value={formData.dob} onChange={e => updateForm('dob', e.target.value)} className="w-full p-3 bg-gray-50 border rounded-xl" />
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">Create Your Profile</h1>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <div className="bg-surface p-8 rounded-2xl shadow-xl">
          <div className="mb-8 flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent transition-all duration-300 -z-10" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
            
            {steps.map(step => (
              <div key={step.id} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${currentStep >= step.id ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'}`}>
                {step.id}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>

          <div className="mt-8 flex justify-between">
            <button onClick={prevStep} disabled={currentStep === 1} className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium ${currentStep === 1 ? 'opacity-50 cursor-not-allowed text-gray-400' : 'text-primary hover:bg-gray-50'}`}>
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button onClick={currentStep === steps.length ? handleSubmit : nextStep} className="btn-primary flex items-center space-x-2">
              <span>{currentStep === steps.length ? 'Complete Profile' : 'Continue'}</span>
              {currentStep !== steps.length && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
