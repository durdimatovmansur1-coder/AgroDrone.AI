import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ThreeDrone } from '../components/ThreeDrone';
import { ArrowRight, ChevronRight, Activity } from 'lucide-react';

export const Home = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-agro-green/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-agro-accent/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center w-full pt-10 lg:pt-0">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agro-green/10 border border-agro-green/20 text-agro-green text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agro-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-agro-green"></span>
              </span>
              AI Integratsiyalashgan Tizim
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
              Aqlli Dehqonchilik <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-agro-green via-emerald-400 to-agro-accent">
                Kelajagi Shu Yerda
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed max-w-lg border-l-2 border-agro-green/30 pl-6">
              Ekinlarni 24/7 nazorat qiluvchi, kasalliklarni erta aniqlovchi va xarajatlarni 60% gacha kamaytiruvchi avtonom dron texnologiyasi.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/system" className="group px-8 py-4 bg-agro-green text-agro-dark font-bold text-lg rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                Qanday Ishlaydi?
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/parts" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center">
                Narxlarni Ko'rish
              </Link>
            </div>

            <div className="mt-12 flex gap-8 items-center text-sm font-medium text-gray-500">
               <div className="flex items-center gap-2">
                  <Activity className="text-agro-green" size={20} />
                  <span>98% Aniqlik</span>
               </div>
               <div className="w-1 h-1 bg-gray-700 rounded-full" />
               <div>AI Vision 4.0</div>
               <div className="w-1 h-1 bg-gray-700 rounded-full" />
               <div>Avtonom Parvoz</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] lg:h-[600px] w-full order-1 lg:order-2"
          >
             <ThreeDrone />
          </motion.div>
        </div>
    </section>
  );
};