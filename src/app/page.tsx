"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bird, Fish, PiggyBank } from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      console.log("Email captured:", email);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 text-stone-800 p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none opacity-30">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <main className="z-10 w-full max-w-md text-center space-y-10">
        
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center space-y-4"
        >
          {/* Custom Logo with Farm Icons */}
          <div className="w-56 h-48 relative mb-4 flex flex-col items-center justify-center">
            {/* Top Icon: Poultry */}
            <div className="flex flex-col items-center z-10">
              <div className="p-3 bg-green-100 rounded-full border-2 border-green-200">
                <Bird size={48} className="text-green-700" strokeWidth={1.5} />
              </div>
            </div>
            
            <div className="flex justify-between w-full max-w-[200px] -mt-4">
              {/* Bottom Left: Fishery */}
              <div className="p-3 bg-blue-50 rounded-full border-2 border-blue-200 transform -rotate-12">
                <Fish size={48} className="text-blue-600" strokeWidth={1.5} />
              </div>
              
              {/* Bottom Right: Piggery */}
              <div className="p-3 bg-pink-50 rounded-full border-2 border-pink-200 transform rotate-12">
                <PiggyBank size={48} className="text-pink-600" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-5xl font-extrabold tracking-tight text-green-900 leading-none">
              TANGA
            </h1>
            <h1 className="text-4xl font-extrabold tracking-tight text-green-900 leading-none">
              ORGANIC
            </h1>
            <p className="text-xs font-medium text-stone-500 tracking-widest pt-2 uppercase">
              Amagi y'Umwimerere - Rwanda
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-sm font-medium text-stone-500 uppercase tracking-widest mt-4">
            <span>Poultry</span>
            <span className="text-stone-300">•</span>
            <span>Fishery</span>
            <span className="text-stone-300">•</span>
            <span>Piggery</span>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg text-stone-600 leading-relaxed max-w-xs mx-auto">
            Growing sustainable nutrition for our community.
          </p>
        </motion.div>

        {/* Simple Notify Form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {isSubmitted ? (
            <div className="p-3 bg-green-50 text-green-800 text-sm rounded border border-green-200">
              Murakoze! We'll update you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email for updates"
                  className="w-full px-4 py-3 rounded border border-stone-200 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 bg-white/60 transition-all placeholder:text-stone-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-green-800 text-white font-medium rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                Notify Me
              </button>
            </form>
          )}
        </motion.div>

      </main>

      <footer className="absolute bottom-6 text-center w-full text-stone-400 text-xs">
        &copy; {new Date().getFullYear()} TangaOrganic. Made in Rwanda.
      </footer>
    </div>
  );
}
