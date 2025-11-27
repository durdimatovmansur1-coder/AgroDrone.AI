import React, { useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, X } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus, MeshDistortMaterial, Float, OrbitControls, Sparkles, Icosahedron, Cylinder, Environment } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Components for Roles ---

const NetworkCore = () => {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (outerRef.current) {
      outerRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      outerRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -state.clock.elapsedTime * 0.5;
      innerRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group>
      <Float speed={4} rotationIntensity={1.5} floatIntensity={2}>
        {/* Core Nucleus */}
        <Sphere args={[0.8, 32, 32]} ref={innerRef}>
          <MeshDistortMaterial 
             color="#00f3ff" 
             emissive="#0077ff"
             emissiveIntensity={2}
             distort={0.6} 
             speed={3} 
             roughness={0.1}
             metalness={1}
          />
        </Sphere>
        
        {/* Outer Wireframe Cage */}
        <Icosahedron args={[1.4, 0]} ref={outerRef}>
          <meshStandardMaterial wireframe color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} />
        </Icosahedron>

        {/* Orbiting Rings */}
        <Torus args={[2, 0.02, 16, 100]} rotation={[Math.PI / 2, 0.4, 0]}>
           <meshBasicMaterial color="#7dd3fc" transparent opacity={0.6} />
        </Torus>
        <Torus args={[1.7, 0.02, 16, 100]} rotation={[0.4, 0, Math.PI / 4]}>
           <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
        </Torus>

        {/* Particles */}
        <Sparkles count={40} scale={4} size={4} speed={0.4} opacity={0.6} color="#00f3ff" />
      </Float>
    </group>
  );
};

const DataStack = () => {
  const group = useRef<THREE.Group>(null);
  
  // Create floating bits
  const bits = useMemo(() => {
    return new Array(6).fill(0).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 1.5
      ] as [number, number, number],
      speed: Math.random() * 0.5 + 0.2
    }));
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Glass Servers */}
        {[0, 1, 2].map((i) => (
           <group key={i} position={[0, (i - 1) * 0.7, 0]}>
              <Box args={[2.2, 0.2, 2.2]}>
                <meshPhysicalMaterial 
                  color="#8b5cf6" 
                  transmission={0.6} 
                  thickness={1} 
                  roughness={0.1} 
                  metalness={0.5}
                  clearcoat={1}
                />
              </Box>
              {/* Glowing Edge */}
              <Box args={[2.25, 0.22, 2.25]}>
                 <meshBasicMaterial wireframe color="#c4b5fd" transparent opacity={0.3} />
              </Box>
              {/* Core Light */}
              <Box args={[1.8, 0.1, 1.8]}>
                 <meshStandardMaterial color="#7c3aed" emissive="#8b5cf6" emissiveIntensity={2} />
              </Box>
           </group>
        ))}

        {/* Floating Data Bits */}
        {bits.map((bit, i) => (
           <FloatingBit key={i} {...bit} />
        ))}

        <Sparkles count={50} scale={3.5} size={3} speed={1} opacity={0.5} color="#d8b4fe" />
      </Float>
    </group>
  );
};

const FloatingBit = ({ position, speed }: { position: [number, number, number], speed: number }) => {
   const ref = useRef<THREE.Mesh>(null);
   useFrame((state) => {
      if(ref.current) {
         ref.current.position.y += speed * 0.02;
         if (ref.current.position.y > 1.5) ref.current.position.y = -1.5;
         ref.current.rotation.x += 0.05;
      }
   });
   return (
      <Box ref={ref} args={[0.15, 0.15, 0.15]} position={position}>
         <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={1} />
      </Box>
   )
}

const TechChip = () => {
  const mesh = useRef<THREE.Group>(null);
  
  useFrame((state) => {
     if(mesh.current) {
        mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
        mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
     }
  });

  return (
    <group ref={mesh} rotation={[0.4, 0.4, 0]}>
       <Float speed={4} rotationIntensity={0.2} floatIntensity={0.5}>
         {/* Main Board */}
         <Box args={[2, 2, 0.2]}>
            <meshStandardMaterial color="#064e3b" metalness={0.8} roughness={0.2} />
         </Box>
         
         {/* Metallic Rim */}
         <Box args={[2.1, 2.1, 0.18]}>
            <meshStandardMaterial color="#065f46" metalness={1} roughness={0.1} />
         </Box>

         {/* Central Processor */}
         <group position={[0,0,0.15]}>
            <Box args={[1, 1, 0.1]}>
               <meshPhysicalMaterial color="#111" metalness={0.8} roughness={0.2} clearcoat={1} />
            </Box>
            {/* Logo/Core pulsing */}
            <Box args={[0.4, 0.4, 0.11]}>
               <PulsingMaterial />
            </Box>
         </group>

         {/* Gold Pins */}
         {[...Array(8)].map((_, i) => {
            const side = Math.floor(i / 2); // 0, 1, 2, 3
            const rotation = [0, 0, side * (Math.PI/2)];
            // Simple positioning logic
            return (
               <group key={i} rotation={[0,0, side * Math.PI/2]}>
                  <Box args={[0.15, 0.4, 0.1]} position={[0.3 + (i%2)*0.4, 1.1, 0]}>
                     <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} />
                  </Box>
               </group>
            )
         })}

         <Sparkles count={30} scale={3} size={2} speed={0.4} opacity={1} color="#34d399" />
       </Float>
    </group>
  );
}

const PulsingMaterial = () => {
   const matRef = useRef<THREE.MeshStandardMaterial>(null);
   useFrame((state) => {
      if(matRef.current) {
         const t = (Math.sin(state.clock.elapsedTime * 3) + 1) / 2;
         matRef.current.emissiveIntensity = 1 + t * 2;
      }
   });
   return <meshStandardMaterial ref={matRef} color="#10b981" emissive="#10b981" />
}

const RoleAvatar = ({ type }: { type: 'pm' | 'backend' | 'hardware' }) => {
  return (
    <div className="w-full h-full bg-gradient-to-b from-gray-900 via-transparent to-transparent rounded-full overflow-hidden">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 2]}>
        <Environment preset="city" />
        
        {/* Custom Lighting based on Role */}
        {type === 'pm' && (
           <>
             <pointLight position={[2, 2, 2]} intensity={2} color="#00ffff" />
             <pointLight position={[-2, -2, 2]} intensity={1} color="#0077ff" />
           </>
        )}
        {type === 'backend' && (
           <>
             <pointLight position={[2, 2, 2]} intensity={2} color="#d946ef" />
             <pointLight position={[-2, -2, 2]} intensity={1} color="#8b5cf6" />
           </>
        )}
        {type === 'hardware' && (
           <>
             <pointLight position={[2, 2, 2]} intensity={2} color="#34d399" />
             <pointLight position={[-2, -2, 2]} intensity={1} color="#fbbf24" />
           </>
        )}
        <ambientLight intensity={0.2} />

        {type === 'pm' && <NetworkCore />}
        {type === 'backend' && <DataStack />}
        {type === 'hardware' && <TechChip />}
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={3} />
      </Canvas>
    </div>
  );
};

// --- Team Data ---

const teamMembers = [
  {
    name: "A'lobek Bobojonov",
    role: "Team Lead & Project Manager",
    desc: "Loyiha strategiyasi, jamoa boshqaruvi va umumiy rejalashtirish uchun mas'ul lider.",
    type: 'pm' as const,
    color: "from-cyan-500 to-blue-600",
    skills: ["Leadership", "Agile", "Strategy"],
    email: "bobojonovalobek7@gmail.com",
    telegram: "alobekk",
    phone: "+998 95 235 96 55"
  },
  {
    name: "Rustambek Baltayev",
    role: "Backend Developer",
    desc: "Server arxitekturasi va ma'lumotlar bazasi bilan ishlovchi kuchli dasturchi.",
    type: 'backend' as const,
    color: "from-purple-500 to-violet-600",
    skills: ["Python", "Django", "PostgreSQL"],
    email: "orifjonotabekov95@gmail.com",
    telegram: "Rustambek_Baltayev",
    phone: "+998 88 660 39 09"
  },
  {
    name: "Suxrobbek Roʻzmatov",
    role: "Backend Developer",
    desc: "API integratsiyasi va yuqori yuklamali tizimlar bo'yicha mutaxassis.",
    type: 'backend' as const,
    color: "from-fuchsia-500 to-purple-600",
    skills: ["Node.js", "Microservices", "Docker"],
    email: "suhrobbek0330@gmail.com",
    telegram: "suhrobbbb2",
    phone: "+998 99 682 03 30"
  },
  {
    name: "Orifjon Otabekov",
    role: "Project Manager",
    desc: "Loyiha hujjatlari, muddatlar nazorati va mijozlar bilan aloqa bo'yicha menejer.",
    type: 'pm' as const,
    color: "from-sky-500 to-indigo-500",
    skills: ["Scrum", "Communication", "Planning"],
    email: "orifjonotabekov95@gmail.com",
    telegram: "Ibnn_Dilshodbek",
    phone: "+998 94 345 27 11"
  },
  {
    name: "Mansur Durdimatov",
    role: "Hardware & Frontend",
    desc: "Dron elektronikasi va foydalanuvchi interfeysini birlashtiruvchi universal muhandis.",
    type: 'hardware' as const,
    color: "from-emerald-500 to-teal-600",
    skills: ["Electronics", "Full Stack","React", "IoT"],
    email: "durdimatovm3909@gmail.com",
    telegram: "developer_ful",
    phone: "+998 88 660 39 09"
  }
];

const TeamCard = ({ member, idx }: { member: typeof teamMembers[0], idx: number }) => {
  const [showPhone, setShowPhone] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-panel p-1 rounded-3xl relative group"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
      
      <div className="bg-agro-surface/80 backdrop-blur-xl p-6 rounded-[22px] h-full flex flex-col items-center text-center border border-white/5 group-hover:border-agro-green/30 transition-colors relative z-10">
        
        {/* 3D Avatar Container */}
        <div className="relative w-48 h-48 mb-6 group-hover:scale-105 transition-transform duration-500 ease-out">
           {/* Animated Glow Border */}
           <div className={`absolute inset--4 bg-gradient-to-tr ${member.color} rounded-full opacity-20 blur-2xl group-hover:opacity-60 group-hover:blur-3xl transition-all duration-500`} />
           
           {/* Rotating Rings */}
           <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-[spin_20s_linear_infinite]" />
           <div className="absolute inset-3 rounded-full border border-white/10 animate-[spin_15s_linear_infinite_reverse]" />
           
           {/* 3D Scene */}
           <div className="absolute inset-2 rounded-full overflow-hidden bg-black/40 border border-white/10 z-10 shadow-2xl backdrop-blur-sm">
              <RoleAvatar type={member.type} />
           </div>

           {/* Tech Status Indicator */}
           <div className={`absolute bottom-6 right-6 z-20 w-3 h-3 rounded-full border border-black shadow-[0_0_15px_currentColor] animate-pulse ${
              member.type === 'pm' ? 'bg-cyan-400 text-cyan-400' : 
              member.type === 'backend' ? 'bg-purple-400 text-purple-400' : 'bg-emerald-400 text-emerald-400'
           }`} />
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">{member.name}</h3>
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 bg-gradient-to-r ${member.color} text-white shadow-lg`}>
          {member.role}
        </span>

        <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-[250px]">
          {member.desc}
        </p>

        <div className="mt-auto w-full">
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {member.skills.map((skill, sIdx) => (
              <span key={sIdx} className="text-[10px] px-2 py-1 bg-white/5 rounded-md text-gray-300 border border-white/5 group-hover:border-white/10 transition-colors">
                {skill}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-white/5 w-full min-h-[50px] flex items-center justify-center">
            {!showPhone ? (
              <div className="flex justify-center gap-4">
                <a 
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Gmail orqali yozish"
                  className="text-gray-400 hover:text-white hover:bg-red-500/80 transition-all transform hover:scale-110 bg-white/5 p-2.5 rounded-full hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                >
                  <Mail size={18} />
                </a>
                <a 
                  href={member.telegram.startsWith('http') ? member.telegram : `https://t.me/${member.telegram.replace('@', '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Telegram"
                  className="text-gray-400 hover:text-white hover:bg-blue-500/80 transition-all transform hover:scale-110 bg-white/5 p-2.5 rounded-full hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                >
                  <Send size={18} />
                </a>
                <button 
                  onClick={() => setShowPhone(true)}
                  title="Telefon"
                  className="text-gray-400 hover:text-white hover:bg-agro-green/80 transition-all transform hover:scale-110 bg-white/5 p-2.5 rounded-full hover:shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                >
                  <Phone size={18} />
                </button>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 bg-agro-green/10 px-4 py-2 rounded-full border border-agro-green/30 w-full justify-between backdrop-blur-md"
              >
                 <div className="flex items-center gap-2 overflow-hidden">
                    <Phone size={14} className="text-agro-green animate-pulse flex-shrink-0" />
                    <a href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`} className="text-white font-mono font-bold text-sm hover:underline whitespace-nowrap">
                        {member.phone}
                    </a>
                 </div>
                 <button 
                    onClick={(e) => { e.stopPropagation(); setShowPhone(false); }} 
                    className="ml-1 text-gray-500 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors"
                 >
                    <X size={14} />
                 </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export const Team = () => {
  return (
    <section className="py-20 min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-agro-green/20 blur-[80px] rounded-full pointer-events-none" />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 relative z-10"
          >
            Bizning Jamoa
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto relative z-10"
          >
            Loyiha ustida ishlayotgan iqtidorli mutaxassislar. Har bir a'zo o'z sohasining yetuk ustasi.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {teamMembers.map((member, idx) => (
             <TeamCard key={idx} member={member} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};