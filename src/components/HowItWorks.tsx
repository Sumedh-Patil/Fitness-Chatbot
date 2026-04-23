import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Share Your Goals",
    description: "Tell the AI your current stats, dietary restrictions, and exactly what you want to achieve (e.g., lose 10lbs, run a 5k)."
  },
  {
    number: "02",
    title: "Get Your Custom Plan",
    description: "Instantly receive a highly tailored workout schedule and a delicious, easy-to-follow nutrition guide."
  },
  {
    number: "03",
    title: "Track & Adapt",
    description: "Chat daily to log your workouts and meals. The AI will adjust your plan dynamically based on your progress."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Your journey starts <br/>in 3 simple steps.</h2>
            <p className="text-gray-400 text-lg mb-12">No more confusing spreadsheets or generic PDF plans. Get a living, breathing fitness plan that adapts to you.</p>
            
            <div className="space-y-10">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl filter blur-3xl"></div>
            <div className="glass-panel p-2 relative rounded-3xl overflow-hidden border-gray-700">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" 
                alt="Healthy nutrition and meal prep" 
                className="rounded-2xl w-full h-[500px] object-cover opacity-90 transition-all duration-500"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
