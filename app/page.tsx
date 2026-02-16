"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Heart, Star, Sparkles, MapPin, Music, Gift, Play, Pause, Camera } from "lucide-react";

// --- DADOS (SEUS TEXTOS) ---
const DATA = {
  names: ["Raylla", "Felipe"],
  date: "Juntos desde 2024",
  music: "/musicas/rubi.mp3",
  chapters: [
    {
      title: "O Início",
      text: "Aquele dia que te vi entrando no ônibus com cara de braba ksksk, nossas conversas depois daquele tempo... Desde o primeiro dia parecia que nos conhecíamos há anos.",
      icon: <MapPin className="w-4 h-4 text-white" />, // Ícone menor no mobile
      color: "bg-rose-400"
    },
    {
      title: "Nossa Sintonia",
      text: "Desde sempre fomos muito próximos. Mesmo com brigas, a gente sempre se entende. Quando estamos juntos, rimos de tudo. É perfeito",
      icon: <Music className="w-4 h-4 text-white" />,
      color: "bg-pink-400"
    },
    {
      title: "Cada Detalhe",
      text: "Amo seu sorriso, seu jeito, suas manias, a sua forma de ver o mundo, seu jeito de fazer tudo. Amo cada detalhe seu",
      icon: <Gift className="w-4 h-4 text-white" />,
      color: "bg-rose-500"
    },
    {
      title: "Para Sempre",
      text: "Nosso relacionamento será eterno. EU TE AMO muito, e sempre vvou amar, estarei sempre ao seu lado",
      icon: <Star className="w-4 h-4 text-white" />,
      color: "bg-pink-500"
    }
  ],
  photos: [
    "/fotos/20250221_204736.jpg",
    "/fotos/20251118_135507.jpg",
    "/fotos/20260204_171955.jpg"
  ],
  finalMessage: "Eu te amo muito, amor."
};

// --- COMPONENTES OTIMIZADOS ---

// 1. Chuva de Corações (Levemente mais lenta para não distrair no mobile)
const FloatingHearts = () => {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(current => {
        const newHearts = [...current, Date.now()];
        return newHearts.slice(-15); // Limita a 15 corações para não pesar no celular
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((id) => (
        <HeartAnimation key={id} />
      ))}
    </div>
  );
};

const HeartAnimation = () => {
  const randomX = Math.random() * 100;
  const randomSize = 10 + Math.random() * 15; // Tamanho menor para telas pequenas
  
  return (
    <motion.div
      initial={{ y: "110vh", x: `${randomX}vw`, opacity: 0 }}
      animate={{ y: "-10vh", opacity: [0, 0.8, 0] }}
      transition={{ duration: 15, ease: "linear" }}
      className="absolute text-rose-200"
    >
      <Heart size={randomSize} fill="currentColor" />
    </motion.div>
  );
};

// 2. Rastro do Mouse (Só aparece em Desktop)
const MouseTrail = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [trail, setTrail] = useState<{x:number, y:number, id:number}[]>([]);

  useEffect(() => {
    // Detecta se é mobile para desativar e economizar bateria
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsMobile(false);
    }
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const handleMove = (e: MouseEvent) => {
      const newSpark = { x: e.clientX, y: e.clientY, id: Date.now() };
      setTrail(prev => [...prev.slice(-8), newSpark]);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {trail.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute text-yellow-400"
            style={{ left: t.x, top: t.y }}
          >
            <Sparkles size={12} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// 3. Player de Música (Maior para toque)
const MusicWidget = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src={DATA.music} loop />
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={toggle}
        className="bg-white p-4 rounded-full shadow-xl border-4 border-rose-100 text-rose-500 flex items-center justify-center w-14 h-14"
      >
        {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
      </motion.button>
    </div>
  );
};

// 4. Polaroid (Adaptável)
const Polaroid = ({ src, rotate }: { src: string, rotate: number }) => (
  <motion.div
    whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
    style={{ rotate: rotate }}
    className="bg-white p-2 pb-6 md:p-3 md:pb-8 rounded-sm shadow-md border border-gray-100 w-36 md:w-52 flex-shrink-0 transition-all cursor-pointer"
  >
    <div className="w-full h-36 md:h-52 bg-rose-100 overflow-hidden rounded-sm">
      <img src={src} className="w-full h-full object-cover" alt="Nós" loading="lazy" />
    </div>
  </motion.div>
);

// 5. LoveNote (Otimizado para Layout Mobile)
const LoveNote = ({ data, index }: any) => {
  const isEven = index % 2 === 0;
  
  return (
    <div className={`relative flex items-center mb-16 md:mb-24 ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Desktop Spacer */}
      <div className="hidden md:block w-1/2" />

      {/* Bolinha Central (Desktop) / Esquerda (Mobile) */}
      <div className="absolute left-[22px] md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
        <motion.div 
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ margin: "-20%" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${data.color} border-4 border-[#fff0f3] shadow-lg flex items-center justify-center`}
        >
          {data.icon}
        </motion.div>
      </div>

      {/* Cartão de Texto */}
      <div className={`w-full pl-16 md:pl-0 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
        <motion.div
          whileHover={{ y: -5 }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-10%" }} transition={{ duration: 0.6 }}
          className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-rose-50 relative overflow-hidden group"
        >
          {/* Decoração de fundo */}
          <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${data.color} opacity-10 transition-transform duration-700`} />
          
          <h3 className="font-serif text-xl md:text-2xl text-gray-800 mb-2 font-bold leading-tight">
            {data.title}
          </h3>
          <p className="text-gray-600 font-sans text-sm leading-relaxed">
            {data.text}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---
export default function CuteLovePage() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="min-h-screen bg-[#fff0f3] overflow-x-hidden selection:bg-rose-200 selection:text-rose-900">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@400;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Quicksand', sans-serif; }
      `}</style>

      <FloatingHearts />
      <MouseTrail />
      <MusicWidget />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6">
        
        {/* HERO */}
        <header className="h-[90vh] flex flex-col items-center justify-center text-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-xl flex items-center justify-center mb-6 border-4 border-rose-50"
          >
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-rose-500 fill-rose-500" />
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-serif text-gray-800 mb-4 leading-tight">
            {DATA.names[0]} <span className="text-rose-400 block md:inline">&</span> {DATA.names[1]}
          </h1>
          
          <p className="text-gray-500 font-sans tracking-[0.2em] uppercase bg-white/60 px-4 py-2 rounded-full backdrop-blur-sm text-xs md:text-base mt-4">
            {DATA.date}
          </p>
        </header>

        {/* ÁREA DE CONTEÚDO */}
        <main className="relative pb-20">
          {/* A LINHA (TRACK) - Ajustada para esquerda no mobile */}
          <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-[4px] bg-rose-100 -translate-x-1/2 rounded-full" />
          
          {/* A LINHA QUE DESCE (PROGRESSO) */}
          <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 h-full overflow-hidden rounded-full">
            <motion.div style={{ scaleY, transformOrigin: "top" }} className="w-full h-full bg-gradient-to-b from-rose-300 to-pink-500" />
          </div>

          <div className="pt-10">
            {DATA.chapters.map((chapter, i) => (
              <LoveNote key={i} index={i} data={chapter} />
            ))}
          </div>
        </main>

        {/* GALERIA POLAROID */}
        <section className="py-20 text-center">
          <div className="mb-12 inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-sm text-rose-400 font-bold tracking-widest uppercase text-xs">
            <Camera size={16} /> Nossas Memórias
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 px-2">
            {DATA.photos.map((src, i) => (
              <Polaroid key={i} src={src} rotate={i % 2 === 0 ? -2 : 2} />
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="h-[40vh] flex flex-col items-center justify-center text-center px-4">
          <motion.div 
            whileTap={{ scale: 0.95 }}
            className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-rose-50 max-w-lg mx-auto relative overflow-hidden w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-rose-50 opacity-50" />
            <div className="relative z-10">
              <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-xl md:text-3xl font-serif text-gray-800 leading-tight mb-4">
                "{DATA.finalMessage}"
              </h2>
              <Heart size={20} className="text-rose-400 fill-rose-200 mx-auto animate-pulse" />
            </div>
          </motion.div>
          <p className="mt-8 text-rose-300 text-[10px] tracking-widest uppercase">Feito com amor</p>
        </footer>

      </div>
    </div>
  );
}