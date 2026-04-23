import { motion } from 'framer-motion';
import { Activity, Flame, Heart, Timer, Trophy, Target } from 'lucide-react';

const features = [
  {
    icon: <Activity className="w-6 h-6 text-primary" />,
    title: "Personalized Workouts",
    description: "Get daily routines tailored exactly to your body, available equipment, and current fitness level."
  },
  {
    icon: <Flame className="w-6 h-6 text-orange-400" />,
    title: "Macro & Diet Tracking",
    description: "Instantly calculate your daily needs. Just text what you ate, and the AI logs your macros perfectly."
  },
  {
    icon: <Heart className="w-6 h-6 text-pink-400" />,
    title: "Health Insights",
    description: "Monitor your progress, sleep quality, and recovery to optimize your performance and avoid burnout."
  },
  {
    icon: <Timer className="w-6 h-6 text-secondary" />,
    title: "24/7 Motivation",
    description: "Need a push? Your AI coach is always awake to keep you accountable and motivated to hit the gym."
  },
  {
    icon: <Trophy className="w-6 h-6 text-yellow-400" />,
    title: "Smart Goal Setting",
    description: "Set realistic, achievable milestones for weight loss, muscle gain, or marathon endurance."
  },
  {
    icon: <Target className="w-6 h-6 text-blue-400" />,
    title: "Form & Technique",
    description: "Ask questions about exercise form and get detailed explanations to prevent injuries and maximize gains."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative z-10 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to <br/><span className="text-gradient">transform your body.</span></h2>
          <p className="text-gray-400 text-lg">Powerful AI features designed to take the guesswork out of your fitness and nutrition journey.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 hover:bg-gray-800/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
