import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Navigation, Camera, Scan, Droplet, Crosshair, ShoppingCart, Info } from 'lucide-react';
import { ComponentItem } from '../types';

const componentsList: ComponentItem[] = [
  { name: "Nvidia Jetson Nano (Lite)", description: "Sun'iy Intellekt miyasi. Tasvirlarni real vaqtda qayta ishlash uchun (Used).", price: 75, icon: "cpu" },
  { name: "Pixhawk 2.4.8", description: "Parvoz kontrolleri. Barqarorlik va avtonom navigatsiya uchun (Clone).", price: 65, icon: "nav" },
  { name: "CSI Kamera 8MP", description: "O'simlik indekslarini kuzatish uchun Raspberry Pi mos keluvchi kamera.", price: 25, icon: "cam" },
  { name: "Motorlar Seti (4x)", description: "2212 920KV motorlar va ESC regulyatorlari to'plami.", price: 80, icon: "prop" },
  { name: "Purkash Tizimi", description: "Mini suv nasosi, naychalar va 2 ta forsunka.", price: 35, icon: "spray" },
  { name: "F450 Ramka", description: "Boshlovchilar uchun mustahkam va arzon plastik/tolali ramka.", price: 25, icon: "frame" }
];

export const Parts = () => {
  const totalMin = 300;
  const totalMax = 350;

  return (
    <section className="py-20 relative min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-bold mb-2">Loyiha Komponentlari</h2>
              <p className="text-gray-400">Arzon va sifatli qismlardan foydalanib yig'ish narxlari.</p>
           </div>
           
           <div className="bg-agro-green/10 px-6 py-4 rounded-2xl border border-agro-green/20 backdrop-blur-md">
              <span className="text-sm text-gray-400 block mb-1">Byudjet (Taxminiy)</span>
              <span className="text-3xl font-bold text-agro-green font-mono">${totalMin} - ${totalMax}</span>
           </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {componentsList.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, borderColor: 'rgba(16, 185, 129, 0.4)' }}
              className="glass-panel p-6 rounded-2xl border border-white/5 transition-all group flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/5 rounded-xl text-agro-green group-hover:bg-agro-green group-hover:text-black transition-colors">
                  {item.icon === 'cpu' && <Cpu size={24} />}
                  {item.icon === 'nav' && <Navigation size={24} />}
                  {item.icon === 'cam' && <Camera size={24} />}
                  {item.icon === 'prop' && <Scan size={24} />}
                  {item.icon === 'spray' && <Droplet size={24} />}
                  {item.icon === 'frame' && <Crosshair size={24} />}
                </div>
                <div className="text-right">
                   <span className="text-lg font-bold text-white block">${item.price}</span>
                   <span className="text-xs text-gray-500">dona/to'plam</span>
                </div>
              </div>
              
              <h4 className="font-bold text-xl mb-2 text-gray-200">{item.name}</h4>
              <p className="text-sm text-gray-400 mb-6 flex-grow leading-relaxed">{item.description}</p>
              
              <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-gray-300 group-hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                 <ShoppingCart size={16} />
                 AliExpress / Uzum
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-start gap-4">
           <Info className="text-blue-400 flex-shrink-0 mt-1" />
           <p className="text-sm text-blue-200">
             Narxlar o'zgaruvchan bo'lishi mumkin. Ko'rsatilgan narxlar Xitoy bozorlari (AliExpress) va mahalliy bozorlardagi o'rtacha eng arzon variantlar asosida hisoblangan.
           </p>
        </div>
      </div>
    </section>
  );
};