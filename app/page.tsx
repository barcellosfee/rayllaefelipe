"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Heart, Star, Sparkles, MapPin, Music, Gift, Play, Pause, Camera } from "lucide-react";

// --- DADOS ---
const DATA = {
  names: ["Raylla", "Felipe"],
  date: "Juntos desde 2024",
  music: "https://cdn.pixabay.com/audio/2022/05/26/audio_f5746f3394.mp3", // Música fofinha
  chapters: [
    {
      title: "O Início",
      text: "Foi como encontrar algo que eu nem sabia que estava procurando. O destino caprichou no nosso encontro.",
      icon: <MapPin className="w-5 h-5 text-white" />,
      color: "bg-rose-400"
    },
    {
      title: "Nossa Sintonia",
      text: "Rimos das mesmas coisas bobas e completamos as frases um do outro. É uma conexão de outras vidas.",
      icon: <Music className="w-5 h-5 text-white" />,
      color: "bg-pink-400"
    },
    {
      title: "Cada Detalhe",
      text: "Amo seu sorriso, seu jeito e até suas manias. Você é meu pacote completo de felicidade.",
      icon: <Gift className="w-5 h-5 text-white" />,
      color: "bg-rose-500"
    },
    {
      title: "Para Sempre",
      text: "Se eu pudesse escolher qualquer lugar no mundo para estar agora, seria dentro do seu abraço.",
      icon: <Star className="w-5 h-5 text-white" />,
      color: "bg-pink-500"
    }
  ],
  // Fotos para as Polaroids (Use links reais depois)
  photos: [
    "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=400",
    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=400",
    "https://images.unsplash.com/photo-1621600411688-4be93cd68504?q=80&w=400"
  ],
  finalMessage: "Você é meu lugar favorito."
};

// --- NOVOS COMPONENTES FOFOS ---

// 1. Chuva de Corações no Fundo
const FloatingHearts = () => {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(current => [...current, Date.now()]);
    }, 2000); // Cria um coração a cada 2 segundos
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
  const randomX = Math.random() * 100; // Posição aleatória
  const randomSize = 10 + Math.random() * 20; // Tamanho aleatório
  
  return (
    <motion.div
      initial={{ y: "110vh", x: `${randomX}vw`, opacity: 0 }}
      animate={{ y: "-10vh", opacity: [0, 1, 0] }}
      transition={{ duration: 10 + Math.random() * 10, ease: "linear" }}
      className="absolute text-rose-200"
      onAnimationComplete={() => {}} 
    >
      <Heart size={randomSize} fill="currentColor" />
    </motion.div>
  );
};

// 2. Rastro do Mouse (Brilhos)
const MouseTrail = () => {
  const [trail, setTrail] = useState<{x:number, y:number, id:number}[]>([]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const newSpark = { x: e.clientX, y: e.clientY, id: Date.now() };
      setTrail(prev => [...prev.slice(-10), newSpark]); // Mantém os últimos 10 brilhos
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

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

// 3. Player de Música Flutuante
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
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggle}
        className="bg-white p-4 rounded-full shadow-xl border-4 border-rose-100 text-rose-500 flex items-center justify-center"
      >
        {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
      </motion.button>
    </div>
  );
};

// 4. Cartão Polaroid
const Polaroid = ({ src, rotate }: { src: string, rotate: number }) => (
  <motion.div
    whileHover={{ scale: 1.1, rotate: 0, zIndex: 10 }}
    style={{ rotate: rotate }}
    className="bg-white p-3 pb-8 rounded-sm shadow-md border border-gray-100 w-40 md:w-52 flex-shrink-0 transition-all cursor-pointer"
  >
    <div className="w-full h-40 md:h-52 bg-rose-100 overflow-hidden rounded-sm">
      <img src={src} className="w-full h-full object-cover" alt="Nós" />
    </div>
  </motion.div>
);

// Componente LoveNote (Mantido)
const LoveNote = ({ data, index }: any) => {
  const isEven = index % 2 === 0;
  return (
    <div className={`relative flex items-center mb-24 ${isEven ? 'flex-row-reverse' : ''}`}>
      <div className="hidden md:block w-1/2" />
      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
        <motion.div 
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ margin: "-20%" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={`w-12 h-12 rounded-full ${data.color} border-4 border-[#fff0f3] shadow-lg flex items-center justify-center`}
        >
          {data.icon}
        </motion.div>
      </div>
      <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
        <motion.div
          whileHover={{ y: -5 }} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-10%" }} transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-white p-8 rounded-[2rem] shadow-lg border border-rose-50 relative overflow-hidden group"
        >
          <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${data.color} opacity-10 group-hover:scale-150 transition-transform duration-700`} />
          <h3 className="font-serif text-2xl text-gray-800 mb-2 font-bold">{data.title}</h3>
          <p className="text-gray-500 font-sans text-sm">{data.text}</p>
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

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* HERO */}
        <header className="h-screen flex flex-col items-center justify-center text-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center mb-6 border-4 border-rose-50"
          >
            <Heart size={40} className="text-rose-500 fill-rose-500" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-gray-800 mb-4">
            {DATA.names[0]} <span className="text-rose-400">&</span> {DATA.names[1]}
          </h1>
          
          <p className="text-gray-500 font-sans tracking-[0.2em] uppercase bg-white/60 px-6 py-2 rounded-full backdrop-blur-sm">
            {DATA.date}
          </p>
        </header>

        {/* ÁREA DE CONTEÚDO */}
        <main className="relative pb-20">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[4px] bg-rose-100 -translate-x-1/2 rounded-full" />
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 h-full overflow-hidden rounded-full">
            <motion.div style={{ scaleY, transformOrigin: "top" }} className="w-full h-full bg-gradient-to-b from-rose-300 to-pink-500" />
          </div>

          <div className="pt-10">
            {DATA.chapters.map((chapter, i) => (
              <LoveNote key={i} index={i} data={chapter} />
            ))}
          </div>
        </main>

        {/* NOVA SEÇÃO: GALERIA POLAROID */}
        <section className="py-20 text-center">
          <div className="mb-12 inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-sm text-rose-400 font-bold tracking-widest uppercase text-xs">
            <Camera size={16} /> Nossas Memórias
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4">
            {DATA.photos.map((src, i) => (
              <Polaroid key={i} src={src} rotate={i % 2 === 0 ? -3 : 3} />
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="h-[40vh] flex flex-col items-center justify-center text-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-white p-10 rounded-[3rem] shadow-xl border border-rose-50 max-w-lg mx-auto relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-rose-50 opacity-50" />
            <div className="relative z-10">
              <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-serif text-gray-800 leading-tight mb-4">
                "{DATA.finalMessage}"
              </h2>
              <Heart size={20} className="text-rose-400 fill-rose-200 mx-auto" />
            </div>
          </motion.div>
          <p className="mt-8 text-rose-300 text-xs tracking-widest uppercase">Feito com amor</p>
        </footer>

      </div>
    </div>
  );
}