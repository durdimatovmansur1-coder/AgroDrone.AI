import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Cpu, Crosshair, Zap } from 'lucide-react';

const steps = [
  { 
    id: "01",
    title: "Monitoring", 
    desc: "Dron multispektral kameralar yordamida dalani avtonom skaner qiladi va NDVI xaritasini tuzadi.",
    icon: <Scan className="w-8 h-8 text-agro-accent" />
  },
  { 
    id: "02",
    title: "AI Tahlil", 
    desc: "Jetson Nano bort kompyuteri real vaqtda tasvirlarni qayta ishlab, kasallik o'choqlarini aniqlaydi.",
    icon: <Cpu className="w-8 h-8 text-agro-green" />
  },
  { 
    id: "03",
    title: "Aqlli Purkash", 
    desc: "Tizim faqat kasallangan hududga signal berib, purkagichlarni ishga tushiradi. Dori tejaladi.",
    icon: <Crosshair className="w-8 h-8 text-rose-400" />
  },
];

export const System = () => {
  return (
    <section className="py-20 relative min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-block p-3 rounded-full bg-agro-green/10 mb-4"
          >
            <Zap className="text-agro-green w-6 h-6" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ishlash Algoritmi
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Bizning tizim murakkab jarayonlarni avtomatlashtirib, oddiy va samarali yechim taklif qiladi.
          </motion.p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[60px] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-agro-accent/0 via-agro-green/30 to-agro-accent/0 border-t border-dashed border-white/20 z-0" />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative z-10"
            >
              <div className="glass-panel p-8 rounded-3xl h-full hover:border-agro-green/30 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                <div className="flex justify-between items-start mb-6">
                   <div className="bg-black/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-agro-green/50 transition-colors shadow-inner">
                     {step.icon}
                   </div>
                   <span className="text-4xl font-extrabold text-white/5 group-hover:text-agro-green/10 transition-colors">
                      {step.id}
                   </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 glass-panel p-8 rounded-3xl border-agro-green/20 bg-gradient-to-br from-agro-green/5 to-transparent text-center">
           <h3 className="text-xl font-bold mb-2 text-white">Natija</h3>
           <p className="text-gray-300">Har bir parvozdan so'ng fermer telefoniga batafsil hisobot va tavsiyalar yuboriladi.</p>
        </div>
      </div>
    </section>
  );
};