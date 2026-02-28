import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, ArrowRight, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { StatCard } from "../ui/StatCard";

interface AuthViewProps {
  onAuthSuccess: (token: string) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = isLogin ? "/api/v1/auth/login" : "/api/v1/auth/register";
      const payload = isLogin ? { email, password } : { name, email, password };
      
      const { data } = await axios.post(endpoint, payload);
      
      localStorage.setItem("token", data.token);
      onAuthSuccess(data.token);
    } catch (err: any) {
      setError(err.response?.data?.error || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center p-4 selection:bg-emerald-500/30">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Branding & Stats */}
        <div className="hidden lg:flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">NEXUS</span>
            </div>
            <h1 className="text-5xl font-black text-white tracking-tight leading-none mb-4 uppercase">
              The Next Gen <br /> <span className="text-emerald-500">Trading Terminal</span>
            </h1>
            <p className="text-zinc-500 text-lg max-w-sm">
              Experience lightning fast trade execution and real-time market data broadcasting.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#151619] border border-[#141414]">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="text-emerald-500" size={18} />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Active</span>
              </div>
              <div className="text-2xl font-black text-white">$2.4T+</div>
              <div className="text-xs text-zinc-500">Global Market Cap</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#151619] border border-[#141414]">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="text-emerald-500" size={18} />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Speed</span>
              </div>
              <div className="text-2xl font-black text-white">0.2s</div>
              <div className="text-xs text-zinc-500">Avg. Execution Time</div>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="w-full max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#151619] border border-[#141414] rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 blur-[80px]" />

            <div className="mb-8">
              <h2 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
                {isLogin ? "Welcome Back" : "Crete Account"}
              </h2>
              <p className="text-zinc-500 text-sm">
                Enter your details to access the terminal
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    key="name"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0A0A0B] border border-[#141414] rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-700"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0A0A0B] border border-[#141414] rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-700"
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0A0A0B] border border-[#141414] rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-700"
                />
              </div>

              {error && (
                <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? "Authenticating..." : (
                  <>
                    {isLogin ? "Login Now" : "Register"} <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-zinc-600 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"} {" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-emerald-500 font-bold hover:underline"
              >
                {isLogin ? "Register here" : "Login here"}
              </button>
            </div>
          </motion.div>

          <p className="text-center text-zinc-700 text-xs mt-8">
            Secure, end-to-end encrypted trading environment. <br />
            © 2026 Nexus Terminal. All rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
