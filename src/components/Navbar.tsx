import { Activity, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 rounded-none border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">FitFlow<span className="text-primary">.AI</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Pricing</a>
            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-full transition-all border border-white/10 hover:border-white/30">
              Sign In
            </button>
            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-full transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              Start Training Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-gray-800 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
            <a href="#features" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white">Features</a>
            <a href="#how-it-works" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white">How it Works</a>
            <a href="#pricing" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white">Pricing</a>
            <button className="w-full mt-4 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-xl">
              Start Training Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
