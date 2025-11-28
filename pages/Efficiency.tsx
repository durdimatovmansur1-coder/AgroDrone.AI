import React from 'react';
import { CostChart } from '../components/CostChart';
import { motion } from 'framer-motion';
import { TrendingDown, Sprout, ShieldCheck } from 'lucide-react';

export const Efficiency = () => {
  return (
    <section className="py-20 bg-agro-surface/30 min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Raqamlar So'zlaganda</h2>
          
          <div className="grid gap-6">
            <motion.div 
               initial={{ x: -20, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: true }}
               className="glass-panel p-6 rounded-2xl flex items-center gap-6"
            > 
               <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
                  <TrendingDown size={32} />
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">60%</div>
                  <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Xarajat Tejami</div>
                  <p className="text-gray-500 text-sm mt-1">Kimyoviy moddalar faqat kerakli joyga sepiladi.</p>
               </div>
            </motion.div>

            <motion.div 
               initial={{ x: -20, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="glass-panel p-6 rounded-2xl flex items-center gap-6"
            >
               <div className="w-16 h-16 rounded-2xl bg-agro-green/10 flex items-center justify-center text-agro-green">
                  <Sprout size={32} />
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">+25%</div>
                  <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Hosildorlik</div>
                  <p className="text-gray-500 text-sm mt-1">Kasallikni erta aniqlash hosil nobud bo'lishini oldini oladi.</p>
               </div>
            </motion.div>
            
            <motion.div 
               initial={{ x: -20, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="glass-panel p-6 rounded-2xl flex items-center gap-6"
            >
               <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <ShieldCheck size={32} />
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">ECO</div>
                  <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Tuproq Himoyasi</div>
                  <p className="text-gray-500 text-sm mt-1">Zaharli moddalar kamayishi ekologiyani asraydi.</p>
               </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
           initial={{ scale: 0.9, opacity: 0 }}
           whileInView={{ scale: 1, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="h-[400px] lg:h-[500px] w-full bg-black/20 rounded-3xl p-6 border border-white/5 relative"
        >
           <div className="absolute top-0 right-0 p-6 opacity-20">
              <Sprout size={100} />
           </div>
           <div className="relative z-10 h-full flex flex-col">
              <h3 className="text-xl font-bold mb-6 text-center text-gray-200">Gektariga Xarajat Analizi ($)</h3>
              <div className="flex-grow">
                 <CostChart />
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};