import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Flame, Target, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-6">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span>Powered by Google Dialogflow</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Crush Your Goals with <br/>
              <span className="text-gradient">AI Coaching.</span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl">
              Your 24/7 personal trainer and nutritionist. Get custom workout routines, personalized meal plans, and instant motivation whenever you need it.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-full transition-all shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] hover:-translate-y-1">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-surface hover:bg-gray-800 rounded-full transition-all border border-gray-700 hover:border-gray-500">
                View Example Plans
              </button>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-background object-cover" src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=100&q=80`} alt="User" />
                ))}
              </div>
              <p>Trusted by 10,000+ fitness enthusiasts</p>
            </div>
          </motion.div>

          {/* Visual Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            <div className="glass-panel p-6 relative">
              {/* Mockup Header */}
              <div className="flex items-center gap-4 pb-4 border-b border-gray-800 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Coach FitFlow</h3>
                  <p className="text-xs text-secondary flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> Online & Ready
                  </p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="space-y-4 mb-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
                  className="bg-gray-800/50 rounded-2xl rounded-tl-sm p-4 max-w-[80%]"
                >
                  <p className="text-sm text-gray-200">Hey! 👋 Ready to crush today's workout or need help with your meal plan?</p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }}
                  className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-sm p-4 max-w-[80%] ml-auto"
                >
                  <p className="text-sm text-white">I need a high-protein vegetarian meal plan for muscle gain. Around 2800 calories.</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.2 }}
                  className="bg-gray-800/50 rounded-2xl rounded-tl-sm p-4 max-w-[80%]"
                >
                  <p className="text-sm text-gray-200">I've got you! I've generated a 2,800 kcal plan with 160g of protein, featuring lentils, tofu, and Greek yogurt. Shall we review the recipes?</p>
                </motion.div>
              </div>

              {/* Mockup Input */}
              <div className="relative">
                <input type="text" disabled placeholder="Type your goal..." className="w-full bg-gray-900 border border-gray-700 rounded-full py-3 px-4 text-sm text-gray-400 focus:outline-none" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary rounded-full text-white">
                  <Target className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -right-6 top-20 glass-panel px-4 py-3 flex items-center gap-3 shadow-xl"
            >
              <div className="p-2 bg-orange-500/20 rounded-full"><Flame className="w-4 h-4 text-orange-400" /></div>
              <div>
                <p className="text-xs text-gray-400">Daily Target</p>
                <p className="text-sm font-bold text-white">2,800 kcal</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
