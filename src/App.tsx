import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Sparkles, Map, Calendar, Feather, Eye, Compass, Wand2, Play, Pause, RotateCcw, Save, Trash2, Image as ImageIcon, Music, CloudRain, Sun, Moon, Wind } from 'lucide-react';

interface Memory {
  id: string;
  date: string;
  time: string;
  text: string;
  scene: SceneData;
  mood: string;
  weather: string;
}

interface SceneData {
  type: 'library' | 'beach' | 'cafe' | 'forest' | 'city' | 'mountain' | 'room' | 'garden';
  title: string;
  description: string;
  image: string;
  color: string;
  particles: string;
  soundscape: string;
}

const sceneLibrary: Record<string, SceneData> = {
  library: {
    type: 'library',
    title: 'The Quiet Library',
    description: 'Tall shelves whisper with forgotten stories. Golden light pools on your desk.',
    image: '/images/library-memory.jpg',
    color: '#8B6B4F',
    particles: 'dust',
    soundscape: 'Pages turning, distant clock ticking'
  },
  beach: {
    type: 'beach',
    title: 'Sunset Shore',
    description: 'Waves write and erase themselves. You leave footprints that the tide remembers.',
    image: '/images/beach-memory.jpg',
    color: '#E67E4D',
    particles: 'spray',
    soundscape: 'Gentle waves, distant gulls'
  },
  cafe: {
    type: 'cafe',
    title: 'Rainy Café',
    description: 'Steam rises from your cup. The world blurs beyond the window.',
    image: '/images/cafe-memory.jpg',
    color: '#6B4F3A',
    particles: 'steam',
    soundscape: 'Soft jazz, rain on glass'
  },
  forest: {
    type: 'forest',
    title: 'Enchanted Path',
    description: 'Sunlight fractures through leaves. Every step stirs ancient green.',
    image: '/images/forest-memory.jpg',
    color: '#4A6B3A',
    particles: 'pollen',
    soundscape: 'Birdsong, rustling leaves'
  },
  city: {
    type: 'city',
    title: 'Neon Night Walk',
    description: 'City lights bloom in puddles. You move through a river of strangers.',
    image: '/images/library-memory.jpg',
    color: '#4A3A6B',
    particles: 'rain',
    soundscape: 'Distant traffic, neon hum'
  },
  mountain: {
    type: 'mountain',
    title: 'Alpine Solitude',
    description: 'Thin air, clear thoughts. The world spreads below like a map.',
    image: '/images/forest-memory.jpg',
    color: '#5A6B7A',
    particles: 'snow',
    soundscape: 'Wind through pines, distant eagle'
  },
  room: {
    type: 'room',
    title: 'Your Quiet Room',
    description: 'Familiar walls hold your thoughts. The lamp casts a circle of warm.',
    image: '/images/cafe-memory.jpg',
    color: '#7A5A4A',
    particles: 'dust',
    soundscape: 'Soft breathing, house settling'
  },
  garden: {
    type: 'garden',
    title: 'Secret Garden',
    description: 'Flowers you forgot you planted. Bees move like slow thoughts.',
    image: '/images/beach-memory.jpg',
    color: '#6B8B4F',
    particles: 'petals',
    soundscape: 'Bees, distant fountain'
  }
};

function analyzeMemory(text: string): { scene: SceneData; mood: string; weather: string } {
  const lower = text.toLowerCase();
  
  let sceneKey = 'room';
  let mood = 'reflective';
  let weather = 'clear';

  // Scene detection
  if (lower.match(/book|read|library|study|page|novel/)) sceneKey = 'library';
  else if (lower.match(/beach|ocean|sea|wave|sand|shore|sunset/)) sceneKey = 'beach';
  else if (lower.match(/coffee|cafe|latte|espresso|rain|window|write/)) sceneKey = 'cafe';
  else if (lower.match(/forest|tree|walk|hike|trail|woods|nature/)) sceneKey = 'forest';
  else if (lower.match(/city|street|walk|night|neon|urban|downtown/)) sceneKey = 'city';
  else if (lower.match(/mountain|climb|peak|hike|altitude|view/)) sceneKey = 'mountain';
  else if (lower.match(/garden|flower|plant|bloom|grow/)) sceneKey = 'garden';
  
  // Mood detection
  if (lower.match(/happy|joy|laugh|smile|wonderful|amazing|love/)) mood = 'joyful';
  else if (lower.match(/sad|lonely|cry|tears|miss|alone/)) mood = 'melancholy';
  else if (lower.match(/peace|calm|quiet|still|serene|tranquil/)) mood = 'peaceful';
  else if (lower.match(/excited|nervous|anxious|energy|rush/)) mood = 'electric';
  else if (lower.match(/nostalgic|remember|memory|past|childhood/)) mood = 'nostalgic';
  
  // Weather
  if (lower.match(/rain|storm|wet|drizzle|pour/)) weather = 'rainy';
  else if (lower.match(/sun|bright|warm|clear|blue sky/)) weather = 'sunny';
  else if (lower.match(/cloud|overcast|grey|gray|mist/)) weather = 'cloudy';
  else if (lower.match(/wind|breeze|gust|air/)) weather = 'windy';
  else if (lower.match(/snow|cold|winter|frost/)) weather = 'snowy';
  else if (lower.match(/night|evening|dark|moon|stars/)) weather = 'night';

  return { scene: sceneLibrary[sceneKey], mood, weather };
}

function ThreeScene({ scene, isPlaying }: { scene: SceneData; isPlaying: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    
    let time = 0;
    const particles: Array<{x: number, y: number, vx: number, vy: number, size: number, opacity: number}> = [];
    
    // Create particles based on scene
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
    
    const animate = () => {
      if (!isPlaying) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      
      time += 0.005;
      
      // Clear with fade
      ctx.fillStyle = 'rgba(10, 8, 20, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      
      const hue = parseInt(scene.color.slice(1, 3), 16);
      gradient.addColorStop(0, `${scene.color}15`);
      gradient.addColorStop(0.5, `hsl(${hue}, 30%, 8%)`);
      gradient.addColorStop(1, '#0a0814');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw floating orbs (memory bubbles)
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + i * 0.2) + Math.sin(time + i) * 50;
        const y = canvas.height * 0.5 + Math.cos(time * 0.7 + i) * 80;
        const radius = 120 + Math.sin(time * 0.5 + i) * 20;
        
        const orbGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        orbGradient.addColorStop(0, `${scene.color}40`);
        orbGradient.addColorStop(0.4, `${scene.color}20`);
        orbGradient.addColorStop(1, `${scene.color}00`);
        
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = orbGradient;
        ctx.fill();
        
        // Orb ring
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${scene.color}60`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      
      // Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${scene.color}${Math.floor(p.opacity * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
        
        // Connect nearby particles
        particles.forEach(other => {
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `${scene.color}${Math.floor((1 - dist / 100) * 30).toString(16).padStart(2, '0')}`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      // Central figure silhouette
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height * 0.65);
      ctx.scale(1.5, 1.5);
      
      // Figure glow
      const figureGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 80);
      figureGlow.addColorStop(0, `${scene.color}30`);
      figureGlow.addColorStop(1, `${scene.color}00`);
      ctx.fillStyle = figureGlow;
      ctx.beginPath();
      ctx.arc(0, -20, 80, 0, Math.PI * 2);
      ctx.fill();
      
      // Simple figure
      ctx.fillStyle = `${scene.color}90`;
      ctx.beginPath();
      ctx.arc(0, -40, 12, 0, Math.PI * 2); // head
      ctx.fill();
      ctx.fillRect(-8, -28, 16, 35); // body
      ctx.fillRect(-20, -20, 12, 4); // arm left
      ctx.fillRect(8, -20, 12, 4); // arm right
      ctx.fillRect(-6, 7, 5, 20); // leg left
      ctx.fillRect(1, 7, 5, 20); // leg right
      
      ctx.restore();
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => cancelAnimationFrame(animationRef.current);
  }, [scene, isPlaying]);
  
  return (
    <div className="relative w-full h-full overflow-hidden rounded-[2rem] bg-[#0a0814] border border-white/10">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <img 
        src={scene.image} 
        alt={scene.title}
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0814] via-transparent to-[#0a0814]/60" />
      
      {/* Scene info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-2xl bg-black/40 rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: scene.color }} />
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Living Memory</span>
              </div>
              <h3 className="text-2xl font-[Fraunces] text-white mb-1">{scene.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-md">{scene.description}</p>
            </div>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                <Music className="w-3.5 h-3.5 text-white/70" />
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4 text-[11px] text-white/50">
            <span className="flex items-center gap-1.5"><Wind className="w-3 h-3" /> {scene.soundscape}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function App() {
  const [memories, setMemories] = useState<Memory[]>(() => {
    const saved = localStorage.getItem('memory-world');
    if (saved) return JSON.parse(saved);
    
    // Demo memories
    return [
      {
        id: '1',
        date: '2024-12-15',
        time: '19:42',
        text: 'Read Murakami in the library today. The light was perfect, golden hour through the tall windows. Felt like time stopped for a while.',
        ...analyzeMemory('Read Murakami in the library today. The light was perfect, golden hour through the tall windows.'),
      },
      {
        id: '2',
        date: '2024-12-14',
        time: '17:20',
        text: 'Walked to the beach after work. Watched the sunset alone but didn\'t feel lonely. The waves kept coming, steady as breathing.',
        ...analyzeMemory('Walked to the beach after work. Watched the sunset alone but didn\'t feel lonely. The waves kept coming, steady as breathing.'),
      },
      {
        id: '3',
        date: '2024-12-13',
        time: '09:15',
        text: 'Rainy morning at the café. Writing in my journal while the city wakes up outside. Coffee steam mixing with my thoughts.',
        ...analyzeMemory('Rainy morning at the café. Writing in my journal while the city wakes up outside. Coffee steam mixing with my thoughts.'),
      }
    ];
  });
  
  const [currentText, setCurrentText] = useState('');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(memories[0] || null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [view, setView] = useState<'write' | 'world'>('world');
  const [isGenerating, setIsGenerating] = useState(false);
  
  useEffect(() => {
    localStorage.setItem('memory-world', JSON.stringify(memories));
  }, [memories]);
  
  const handleSaveMemory = () => {
    if (!currentText.trim()) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const analysis = analyzeMemory(currentText);
      const now = new Date();
      const newMemory: Memory = {
        id: Date.now().toString(),
        date: now.toISOString().split('T')[0],
        time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        text: currentText,
        ...analysis
      };
      
      setMemories(prev => [newMemory, ...prev]);
      setSelectedMemory(newMemory);
      setCurrentText('');
      setIsGenerating(false);
      setView('world');
    }, 1200);
  };
  
  const deleteMemory = (id: string) => {
    setMemories(prev => prev.filter(m => m.id !== id));
    if (selectedMemory?.id === id) {
      setSelectedMemory(memories.find(m => m.id !== id) || null);
    }
  };
  
  const WeatherIcon = ({ weather }: { weather: string }) => {
    switch (weather) {
      case 'rainy': return <CloudRain className="w-3.5 h-3.5" />;
      case 'sunny': return <Sun className="w-3.5 h-3.5" />;
      case 'night': return <Moon className="w-3.5 h-3.5" />;
      case 'windy': return <Wind className="w-3.5 h-3.5" />;
      default: return <CloudRain className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050308] text-white overflow-hidden relative selection:bg-violet-500/30">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { font-variant-ligatures: common-ligatures; }
        html { scrollbar-width: none; }
        ::-webkit-scrollbar { display: none; }
        body { font-family: 'Inter', system-ui, -apple-system, sans-serif; background: #050308; }
        .font-fraunces { font-family: 'Fraunces', Georgia, serif; }
      `}</style>
      
      {/* Ambient background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(236,72,153,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[200px]" />
      </div>
      
      {/* Grid pattern */}
      <div className="fixed inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
        backgroundSize: '64px 64px'
      }} />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur-2xl border-b border-white/[0.05] bg-black/20">
          <div className="max-w-[1800px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute -inset-2 bg-violet-500/20 rounded-full blur-xl" />
                  <div className="relative w-9 h-9 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-950/50">
                    <Sparkles className="w-4.5 h-4.5 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="font-fraunces text-[22px] leading-none tracking-tight">memory.world</h1>
                  <p className="text-[10px] text-white/40 tracking-widest uppercase font-medium mt-0.5">living diary</p>
                </div>
              </div>
              
              <div className="hidden lg:flex items-center gap-2 ml-8 pl-8 border-l border-white/10">
                <button
                  onClick={() => setView('world')}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${view === 'world' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                >
                  <span className="flex items-center gap-1.5"><Map className="w-3.5 h-3.5" /> World</span>
                </button>
                <button
                  onClick={() => setView('write')}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${view === 'write' ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                >
                  <span className="flex items-center gap-1.5"><Feather className="w-3.5 h-3.5" /> Write</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 text-[12px] text-white/50 pr-3 border-r border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {memories.length} memories alive
              </div>
              <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10">
                <Compass className="w-4 h-4 text-white/70" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-[1800px] w-full mx-auto px-6 md:px-10 py-8 md:py-10">
          <AnimatePresence mode="wait">
            {view === 'write' ? (
              <motion.div
                key="write"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-[900px] mx-auto"
              >
                <div className="mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
                    <Wand2 className="w-3 h-3 text-violet-400" />
                    <span className="text-[11px] uppercase tracking-widest text-violet-300 font-medium">AI Memory Weaver</span>
                  </div>
                  <h2 className="font-fraunces text-[48px] md:text-[64px] leading-[0.9] tracking-tight mb-4">
                    What did you
                    <br />
                    <span className="text-white/40">live today?</span>
                  </h2>
                  <p className="text-[15px] leading-relaxed text-white/60 max-w-xl">
                    Write freely. Our AI reads between the lines—places, feelings, weather—and builds a living 3D world from your words. No prompts needed.
                  </p>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600/50 via-fuchsia-600/50 to-blue-600/50 rounded-[2rem] blur-2xl opacity-20 group-focus-within:opacity-40 transition-opacity" />
                  <div className="relative bg-[#0c0a12]/80 backdrop-blur-2xl rounded-[2rem] border border-white/10 overflow-hidden">
                    <div className="p-8 md:p-10">
                      <textarea
                        value={currentText}
                        onChange={(e) => setCurrentText(e.target.value)}
                        placeholder="Today I walked to the old library. It was raining, and the smell of books mixed with coffee from my thermos. I read for three hours and lost track of time..."
                        className="w-full h-[280px] bg-transparent text-[17px] leading-relaxed placeholder:text-white/20 text-white/90 resize-none focus:outline-none font-[350]"
                        autoFocus
                      />
                      
                      <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-[12px] text-white/40">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </div>
                          <div className="w-px h-4 bg-white/10" />
                          <div className="text-[12px] text-white/40 font-mono">{currentText.length} characters</div>
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleSaveMemory}
                          disabled={!currentText.trim() || isGenerating}
                          className="relative group/btn overflow-hidden px-6 py-2.5 bg-white text-black rounded-full font-medium text-[14px] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            {isGenerating ? (
                              <>
                                <div className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                                Weaving memory...
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5" />
                                Create World
                              </>
                            )}
                          </span>
                        </motion.button>
                      </div>
                    </div>
                    
                    {/* Live preview of what AI detects */}
                    {currentText.length > 20 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="border-t border-white/5 bg-white/[0.02] px-8 md:px-10 py-4"
                      >
                        <div className="flex items-center gap-6 text-[12px]">
                          <div className="flex items-center gap-2">
                            <span className="text-white/40">Detected:</span>
                            {(() => {
                              const { scene, mood, weather } = analyzeMemory(currentText);
                              return (
                                <div className="flex items-center gap-3">
                                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 flex items-center gap-1.5">
                                    <ImageIcon className="w-3 h-3" /> {scene.title}
                                  </span>
                                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 capitalize">{mood}</span>
                                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 flex items-center gap-1 capitalize">
                                    <WeatherIcon weather={weather} /> {weather}
                                  </span>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: BookOpen, label: 'Reading', example: 'reading in library' },
                    { icon: CloudRain, label: 'Weather', example: 'rainy café morning' },
                    { icon: Moon, label: 'Time', example: 'midnight walk' }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setCurrentText(prev => prev + (prev ? ' ' : '') + `I was ${item.example} and `)}
                      className="group p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 transition-all text-left"
                    >
                      <item.icon className="w-4 h-4 text-white/40 group-hover:text-white/70 mb-2 transition-colors" />
                      <div className="text-[13px] text-white/70 group-hover:text-white transition-colors">{item.label}</div>
                      <div className="text-[11px] text-white/30 mt-0.5">Try "{item.example}"</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="world"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-10 items-start"
              >
                {/* 3D World Viewer */}
                <div className="relative">
                  <div className="sticky top-[100px]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <h2 className="font-fraunces text-[28px]">Your World</h2>
                        <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                          <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-medium flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" /> Live
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>
                        <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors">
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="aspect-[16/10] w-full">
                      {selectedMemory ? (
                        <ThreeScene scene={selectedMemory.scene} isPlaying={isPlaying} />
                      ) : (
                        <div className="w-full h-full rounded-[2rem] bg-[#0a0814] border border-white/10 flex items-center justify-center">
                          <div className="text-center">
                            <Sparkles className="w-8 h-8 text-white/20 mx-auto mb-3" />
                            <p className="text-white/40">Write your first memory to create a world</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-[12px] text-white/40">
                      <span className="font-mono">MEMORY_ID:{selectedMemory?.id.slice(-6).toUpperCase() || 'NULL'}</span>
                      <span className="flex items-center gap-3">
                        <span>Particles: {selectedMemory?.scene.particles || 'none'}</span>
                        <span>•</span>
                        <span>Render: WebGL 2.0</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Memories Timeline */}
                <div className="min-h-[600px]">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-fraunces text-[22px] mb-1">Memory Archive</h3>
                      <p className="text-[13px] text-white/50">Each entry becomes a place you can revisit</p>
                    </div>
                    <button
                      onClick={() => setView('write')}
                      className="px-3.5 py-2 rounded-full bg-white text-black text-[13px] font-medium hover:bg-white/90 transition-colors flex items-center gap-1.5"
                    >
                      <Feather className="w-3.5 h-3.5" /> New
                    </button>
                  </div>
                  
                  <div className="space-y-3 max-h-[720px] overflow-y-auto pr-2 -mr-2" style={{ scrollbarWidth: 'none' }}>
                    {memories.map((memory, idx) => (
                      <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => setSelectedMemory(memory)}
                        className={`group relative cursor-pointer rounded-[1.5rem] border transition-all ${selectedMemory?.id === memory.id ? 'bg-white/[0.06] border-white/20' : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10'}`}
                      >
                        <div className="p-5">
                          <div className="flex items-start gap-4">
                            <div className="relative shrink-0">
                              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-1 ring-white/10">
                                <img src={memory.scene.image} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#050308] flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: memory.scene.color }} />
                              </div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-[11px] font-mono text-white/40">{memory.date}</span>
                                <span className="text-white/20">•</span>
                                <span className="text-[11px] font-mono text-white/40">{memory.time}</span>
                                <div className="ml-auto flex items-center gap-1">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wide font-medium ${memory.mood === 'joyful' ? 'bg-amber-500/20 text-amber-300' : memory.mood === 'melancholy' ? 'bg-blue-500/20 text-blue-300' : memory.mood === 'peaceful' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-violet-500/20 text-violet-300'}`}>{memory.mood}</span>
                                </div>
                              </div>
                              
                              <p className="text-[14px] leading-snug text-white/80 line-clamp-2 mb-2.5 font-[350]">{memory.text}</p>
                              
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-[11px] text-white/40">
                                  <span className="flex items-center gap-1"><Map className="w-3 h-3" /> {memory.scene.title}</span>
                                  <span className="flex items-center gap-1 capitalize"><WeatherIcon weather={memory.weather} /> {memory.weather}</span>
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); deleteMemory(memory.id); }}
                                  className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full hover:bg-red-500/20 flex items-center justify-center transition-all"
                                >
                                  <Trash2 className="w-3 h-3 text-white/40 hover:text-red-400" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {selectedMemory?.id === memory.id && (
                          <motion.div layoutId="active-memory" className="absolute inset-0 rounded-[1.5rem] ring-1 ring-violet-500/50 pointer-events-none" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                  
                  {memories.length === 0 && (
                    <div className="text-center py-20 px-8 rounded-[2rem] border border-dashed border-white/10 bg-white/[0.01]">
                      <BookOpen className="w-10 h-10 text-white/20 mx-auto mb-4" />
                      <h4 className="font-fraunces text-[20px] mb-2">No memories yet</h4>
                      <p className="text-[14px] text-white/50 mb-6 max-w-sm mx-auto">Your first entry will generate a living 3D world you can walk through anytime.</p>
                      <button onClick={() => setView('write')} className="px-4 py-2 rounded-full bg-white text-black text-[13px] font-medium">
                        Write first memory
                      </button>
                    </div>
                  )}
                  
                  {/* World stats */}
                  <div className="mt-8 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                    <h4 className="text-[12px] uppercase tracking-widest text-white/40 font-medium mb-3">World Statistics</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: 'Total Memories', value: memories.length },
                        { label: 'Places Visited', value: new Set(memories.map(m => m.scene.type)).size },
                        { label: 'Days Active', value: new Set(memories.map(m => m.date)).size }
                      ].map(stat => (
                        <div key={stat.label}>
                          <div className="text-[24px] font-fraunces leading-none">{stat.value}</div>
                          <div className="text-[11px] text-white/40 mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Mobile nav */}
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-white/10 shadow-2xl">
            {[
              { id: 'world', icon: Map, label: 'World' },
              { id: 'write', icon: Feather, label: 'Write' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setView(tab.id as any)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all flex items-center gap-1.5 ${view === tab.id ? 'bg-white text-black' : 'text-white/70'}`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer hint */}
        <div className="border-t border-white/5 py-6 px-6 md:px-10">
          <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/30">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><Save className="w-3 h-3" /> Auto-saved locally</span>
              <span className="hidden md:block">•</span>
              <span>AI analyzes mood, location, weather & time automatically</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Built with</span>
              <Sparkles className="w-3 h-3 text-violet-400" />
              <span>memory.world v1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}