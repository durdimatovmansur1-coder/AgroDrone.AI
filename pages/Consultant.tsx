import React from 'react';
import { GeminiConsultant } from '../components/GeminiConsultant';
import { Sparkles } from 'lucide-react';

export const Consultant = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
       {/* Decorative BG */}
       <div className="absolute inset-0 bg-agro-green/5 radial-gradient" />
       
       <div className="relative z-10 w-full max-w-5xl h-full flex flex-col gap-6">
         <div className="text-center flex-shrink-0">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-agro-green/20 text-agro-green text-sm font-bold mb-3 border border-agro-green/30">
             <Sparkles size={14} />
             AgroDrone AI Engineer
           </div>
           <h2 className="text-3xl md:text-4xl font-bold mb-2">Loyiha Maslahatchisi</h2>
           <p className="text-gray-400 text-sm md:text-base">
             Dron yig'ish, dasturlash yoki ehtiyot qismlar bo'yicha istalgan savolingizni bering.
           </p>
         </div>
         
         <div className="flex-grow min-h-0 w-full">
            <GeminiConsultant />
         </div>
       </div>
    </section>
  );
};