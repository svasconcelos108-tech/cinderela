/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Sparkles, 
  Music, 
  Volume2, 
  VolumeX,
  Heart
} from 'lucide-react';

interface Scene {
  id: number;
  title: string;
  description: string;
  prompt: string;
  imageUrl: string;
  accent: string;
}

const SCENES: Scene[] = [
  {
    id: 1,
    title: "Cinderela limpando a casa",
    description: "Cinderela era uma jovem bondosa que vivia em uma casa antiga e aconchegante. Mesmo com as tarefas difíceis, ela nunca perdia a doçura, sempre acompanhada por seus pequenos amigos animais.",
    prompt: "Cinderella as a kind young girl with simple clothes, cleaning a cozy old house, surrounded by small animals like mice and birds helping her, warm sunlight coming through the window, gentle and emotional scene, children's book illustration, soft watercolor style, pastel colors, magical atmosphere",
    imageUrl: "", // Will be generated
    accent: "bg-amber-50"
  },
  {
    id: 2,
    title: "Cinderela com os animais",
    description: "No sótão da casa, Cinderela encontrava paz. Seus amigos ratinhos e pássaros eram sua verdadeira família, ouvindo seus sonhos e compartilhando momentos de alegria.",
    prompt: "Cinderella sitting on the floor smiling, surrounded by cute mice, birds and butterflies, animals interacting lovingly with her, cozy cottage interior, soft magical feeling, children's book illustration, pastel watercolor style",
    imageUrl: "",
    accent: "bg-blue-50"
  },
  {
    id: 3,
    title: "O convite do baile",
    description: "Um dia, um convite real chegou! Todas as jovens do reino foram convidadas para o grande baile no castelo. Enquanto suas irmãs celebravam, Cinderela sentia uma ponta de esperança.",
    prompt: "stepsisters excited looking at a royal invitation, elegant paper with golden details, Cinderella watching from behind with hopeful expression, inside a modest home, contrast between excitement and sadness, children's book illustration, warm tones",
    imageUrl: "",
    accent: "bg-rose-50"
  },
  {
    id: 4,
    title: "A fada madrinha",
    description: "Quando tudo parecia perdido, uma luz mágica surgiu. Sua Fada Madrinha transformou uma simples abóbora em uma carruagem dourada e seus trapos em um vestido deslumbrante.",
    prompt: "fairy godmother appearing in glowing magical light, transforming a pumpkin into a carriage, mice turning into horses, Cinderella amazed, sparkles everywhere, night scene, magical and bright, children's book illustration, soft watercolor fantasy style",
    imageUrl: "",
    accent: "bg-purple-50"
  },
  {
    id: 5,
    title: "O baile",
    description: "No castelo, Cinderela encantou a todos. Ela dançou com o Príncipe sob o brilho de mil candelabros, em um momento que parecia um sonho tornado realidade.",
    prompt: "Cinderella in a sparkling blue gown dancing with a prince in a grand ballroom, chandeliers glowing, royal atmosphere, elegant people in the background, magical romantic mood, children's book illustration, pastel and luminous colors",
    imageUrl: "",
    accent: "bg-indigo-50"
  },
  {
    id: 6,
    title: "A fuga à meia-noite",
    description: "Ao soar da meia-noite, a magia começou a desaparecer. Cinderela correu pelas escadarias do palácio, deixando para trás apenas um delicado sapatinho de cristal.",
    prompt: "Cinderella running down palace stairs at night, losing a glass slipper, motion and urgency, glowing moonlight, dramatic but soft scene, children's book illustration, watercolor style",
    imageUrl: "",
    accent: "bg-slate-100"
  },
  {
    id: 7,
    title: "O sapatinho",
    description: "O Príncipe procurou por todo o reino a dona do sapatinho. Quando chegou à casa de Cinderela, o sapatinho serviu perfeitamente, revelando a verdadeira princesa.",
    prompt: "prince holding a glass slipper, trying it on different girls, stepsisters struggling, Cinderella in the background calm and hopeful, cozy interior, storytelling composition, children's book illustration",
    imageUrl: "",
    accent: "bg-cyan-50"
  },
  {
    id: 8,
    title: "Final feliz",
    description: "Cinderela e o Príncipe casaram-se e viveram felizes para sempre em um reino onde a bondade e o amor sempre vencem.",
    prompt: "Cinderella and prince together in a beautiful garden, smiling, peaceful and happy ending, castle in the background, flowers and soft sunlight, magical fairytale ending, children's book illustration, pastel watercolor style",
    imageUrl: "",
    accent: "bg-emerald-50"
  }
];

const getImageUrl = (prompt: string, seed: number) => {
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?seed=${seed}&width=1000&height=800&nologo=true`;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(-1); // -1 is cover
  const [isMuted, setIsMuted] = useState(true);
  const [showSparkles, setShowSparkles] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [seeds, setSeeds] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const getSeed = (page: number) => seeds[page] || 42;

  const regenerateImage = () => {
    const newSeed = Math.floor(Math.random() * 1000000);
    setSeeds(prev => ({ ...prev, [currentPage]: newSeed }));
    setIsLoading(true);
    triggerSparkles();
  };

  const nextPage = () => {
    if (currentPage < SCENES.length - 1) {
      setCurrentPage(prev => prev + 1);
      triggerSparkles();
    }
  };

  const prevPage = () => {
    if (currentPage > -1) {
      setCurrentPage(prev => prev - 1);
      triggerSparkles();
    }
  };

  const triggerSparkles = () => {
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-storybook-paper selection:bg-pastel-pink selection:text-slate-900 overflow-hidden flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Texture */}
      <div className="fixed inset-0 paper-texture opacity-30 pointer-events-none" />
      <div className="watercolor-overlay" />

      {/* Floating Sparkles Effect */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
          >
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{ 
                  scale: [0, 1, 0], 
                  x: (Math.random() - 0.5) * 400, 
                  y: (Math.random() - 0.5) * 400,
                  rotate: Math.random() * 360
                }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute"
              >
                <Sparkles className="text-pastel-gold w-6 h-6 fill-pastel-gold" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Book Container */}
      <div className="relative w-full max-w-5xl aspect-[4/3] md:aspect-[16/9] bg-white rounded-2xl shadow-2xl overflow-hidden border-8 border-white/50 ring-1 ring-slate-200 flex flex-col md:flex-row">
        
        <AnimatePresence mode="wait">
          {currentPage === -1 ? (
            /* Cover Page */
            <motion.div
              key="cover"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-gradient-to-br from-pastel-blue via-white to-pastel-pink relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mb-8"
              >
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-8 border-white shadow-xl relative">
                  <img 
                    src={getImageUrl(SCENES[0].prompt, 42)} 
                    alt="Cinderella Cover"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pastel-blue/40 to-transparent" />
                </div>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-serif text-slate-800 mb-4 tracking-tight">
                Cinderela
              </h1>
              <p className="text-xl md:text-2xl font-serif italic text-slate-500 mb-8">
                Um Conto de Fadas Encantado
              </p>
              
              <button
                onClick={nextPage}
                className="group relative px-8 py-3 bg-slate-800 text-white rounded-full font-medium overflow-hidden transition-all hover:pr-12 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Começar a Leitura
                  <BookOpen className="w-5 h-5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pastel-pink to-pastel-blue opacity-0 group-hover:opacity-20 transition-opacity" />
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
              </button>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                Era uma vez...
                <Sparkles className="w-4 h-4" />
              </div>
            </motion.div>
          ) : (
            /* Story Pages */
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex-1 flex flex-col md:flex-row h-full"
            >
              {/* Illustration Side */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`img-container-${currentPage}-${getSeed(currentPage)}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full"
                  >
                    <motion.img
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.5 }}
                      src={getImageUrl(SCENES[currentPage].prompt, getSeed(currentPage))}
                      alt={SCENES[currentPage].title}
                      onLoad={() => setIsLoading(false)}
                      className={`w-full h-full object-cover illustration transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>

                {isLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/80 backdrop-blur-sm">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-12 h-12 text-pastel-gold fill-pastel-gold" />
                    </motion.div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">Pintando a cena...</p>
                  </div>
                )}

                <div className={`absolute inset-0 opacity-20 mix-blend-overlay ${SCENES[currentPage].accent}`} />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
                
                {/* Page Number Badge */}
                <div className="absolute top-6 left-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-600 font-serif font-bold shadow-lg border border-slate-200">
                  {currentPage + 1}
                </div>

                {/* Illustration Controls */}
                <div className="absolute bottom-6 right-6 flex gap-2">
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-pastel-blue transition-all active:scale-90"
                    title="Ver em tela cheia"
                  >
                    <BookOpen className="w-5 h-5" />
                  </button>
                  <button
                    onClick={regenerateImage}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-pastel-pink transition-all active:scale-90"
                    title="Gerar nova versão desta cena"
                  >
                    <Sparkles className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Fullscreen Overlay */}
              <AnimatePresence>
                {isFullscreen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
                    onClick={() => setIsFullscreen(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="relative max-w-6xl w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-4 border-white"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img 
                        src={getImageUrl(SCENES[currentPage].prompt, getSeed(currentPage))}
                        alt={SCENES[currentPage].title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={() => setIsFullscreen(false)}
                        className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                      >
                        <ChevronRight className="w-6 h-6 rotate-45" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                        <h3 className="text-2xl font-serif text-white mb-2">{SCENES[currentPage].title}</h3>
                        <p className="text-white/80 italic font-serif">{SCENES[currentPage].description}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Text Side */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full p-8 md:p-12 flex flex-col justify-center bg-white relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-800 mb-6 leading-tight">
                    {SCENES[currentPage].title}
                  </h2>
                  <div className="w-12 h-1 bg-pastel-pink mb-6 rounded-full" />
                  <p className="text-lg md:text-xl font-serif text-slate-600 leading-relaxed italic mb-8">
                    "{SCENES[currentPage].description}"
                  </p>

                  <button
                    onClick={() => setShowPrompt(!showPrompt)}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-pastel-pink transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    {showPrompt ? "Ocultar Prompt de Arte" : "Ver Prompt de Arte"}
                  </button>

                  <AnimatePresence>
                    {showPrompt && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-100 text-[10px] font-mono text-slate-400 leading-relaxed"
                      >
                        {SCENES[currentPage].prompt}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Navigation Controls */}
                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                  <button
                    onClick={prevPage}
                    className="p-3 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-800"
                    title="Página Anterior"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  
                  <div className="flex gap-1">
                    {SCENES.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === currentPage ? 'w-6 bg-slate-800' : 'w-1.5 bg-slate-200'}`}
                      />
                    ))}
                  </div>

                  {currentPage === SCENES.length - 1 ? (
                    <button
                      onClick={() => setCurrentPage(-1)}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                    >
                      Recomeçar
                      <Sparkles className="w-3 h-3" />
                    </button>
                  ) : (
                    <button
                      onClick={nextPage}
                      className="p-3 rounded-full hover:bg-slate-100 transition-all text-slate-400 hover:text-slate-800"
                      title="Próxima Página"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Toolbar */}
      <div className="mt-8 flex items-center gap-6">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-slate-200 text-slate-600 hover:bg-white transition-all shadow-sm"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="text-xs font-semibold uppercase tracking-wider">Música</span>
        </button>

        <div className="flex items-center gap-2 text-slate-400">
          <Heart className="w-4 h-4 fill-pastel-pink text-pastel-pink" />
          <span className="text-xs font-medium uppercase tracking-widest">Feito com carinho</span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="fixed bottom-4 right-4 text-[10px] text-slate-400 uppercase tracking-[0.2em] font-medium hidden md:block">
        Use as setas do teclado para navegar
      </div>
    </div>
  );
}
