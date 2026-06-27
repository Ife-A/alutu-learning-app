'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginScreen() {
  const router = useRouter();
  const [role, setRole] = useState('student'); // Controls structural type matching
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert("Please fill in your login parameters.");
      return;
    }

    // Router intercept layer mapping back to our core modules
    if (role === 'instructor') {
      alert("Instructor session approved. Accessing Core Management Suite...");
      router.push('/instructor');
    } else {
      alert("Student profile authenticated. Streaming active lesson logs...");
      router.push('/');
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 w-full max-w-sm">
        {/* Academic Context Branded Banner */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-xl font-bold shadow mb-2">🎓</div>
          <h1 className="text-lg font-bold text-gray-900">ALUTU Project Platform</h1>
          <p className="text-xs text-gray-400">Integrated Blended Learning System</p>
        </div>

        {/* Role Segment Selector */}
        <div className="flex bg-gray-100 p-1 rounded-lg mb-4">
          <button 
            type="button"
            onClick={() => setRole('student')}
            className={`flex-1 text-xs font-semibold py-2 rounded-md transition-colors ${role === 'student' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500'}`}
          >
            📱 Student Access
          </button>
          <button 
            type="button"
            onClick={() => setRole('instructor')}
            className={`flex-1 text-xs font-semibold py-2 rounded-md transition-colors ${role === 'instructor' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500'}`}
          >
            👨‍🏫 Instructor Portal
          </button>
        </div>

        {/* Login Credentials Inputs */}
        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label className="block text-[11px] font-medium text-gray-500 uppercase mb-1">Registration Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., student@school.edu.ng" 
              className="w-full bg-white p-2.5 rounded-lg text-sm border border-gray-300 outline-none focus:border-emerald-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-500 uppercase mb-1">Password Credentials</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-white p-2.5 rounded-lg text-sm border border-gray-300 outline-none focus:border-emerald-500 text-gray-900"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 text-white font-medium p-2.5 rounded-lg text-sm shadow hover:bg-emerald-700 transition-colors mt-2"
          >
            Sign In to Classroom
          </button>
        </form>

        <p className="text-[10px] text-center text-gray-400 mt-4">
          Reg. No: EDT/Ph.D/24/008 • Educational Technology Research
        </p>
      </div>
    </main>
  );
}
