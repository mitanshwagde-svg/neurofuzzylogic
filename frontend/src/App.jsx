import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, Cpu, Code2, Network, Sparkles, Terminal } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000';

function App() {
  const [attendance, setAttendance] = useState(75);
  const [assignment, setAssignment] = useState(65);
  const [test, setTest] = useState(80);
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);

  const addLog = (msg, type = "info") => {
    setLogs(prev => [...prev.slice(-4), { time: new Date().toLocaleTimeString(), msg, type }]);
  };

  useEffect(() => {
    const fetchPrediction = async () => {
      setLoading(true);
      addLog(`POST /predict | Payload: { att: ${attendance}, ass: ${assignment}, tst: ${test} }`, "request");
      try {
        const start = performance.now();
        const response = await axios.post(`${API_URL}/predict`, { attendance, assignment, test });
        const latency = (performance.now() - start).toFixed(2);
        setPrediction(response.data);
        addLog(`200 OK | Latency: ${latency}ms | NN-Class: ${response.data.nn_prediction}`, "success");
      } catch (error) {
        addLog(`500 ERROR | Inference Engine Offline`, "error");
        console.error("Error fetching prediction:", error);
      } finally {
        setLoading(false);
      }
    };
    
    // Debounce to prevent excessive API calls
    const timer = setTimeout(() => { fetchPrediction(); }, 350);
    return () => clearTimeout(timer);
  }, [attendance, assignment, test]);

  // Membership Data Generation
  const membershipData = [];
  for (let i = 0; i <= 100; i += 5) {
    membershipData.push({
      score: i,
      poor: Math.max(0, Math.min(1, (40 - i) / 40, (i - 0) / 0 || 1)),
      average: Math.max(0, Math.min((i - 30) / 30, (80 - i) / 20)),
      good: Math.max(0, Math.min((i - 60) / 40, 1)),
    });
  }

  const getTheme = (predClass) => {
    if (predClass === 'Poor') return { text: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/30' };
    if (predClass === 'Average') return { text: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30' };
    if (predClass === 'Good') return { text: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30' };
    return { text: 'text-slate-500', bg: 'bg-white/5', border: 'border-white/10' };
  };

  const theme = prediction ? getTheme(prediction.nn_prediction) : getTheme('');

  return (
    <div className="min-h-screen relative font-mono text-slate-200 selection:bg-indigo-500/30">
      {/* Heavy Engineering Background */}
      <div className="fixed inset-0 bg-[#020202] -z-20"></div>
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Ambient Pulsing Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] -z-10 mix-blend-screen pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[100px] -z-10 mix-blend-screen pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 py-8 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
          <div className="flex items-center space-x-4">
            <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/30">
              <Network className="w-7 h-7 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white flex items-center space-x-3">
                <span>NeuroFuzz.AI</span>
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  v2.0 Model
                </span>
              </h1>
              <p className="text-xs text-slate-500 mt-1">Recruiter Dashboard // Real-time ML Inference</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>API: Online</span>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
          
          {/* LEFT COLUMN: Controls & System Logs */}
          <div className="lg:col-span-3 flex flex-col space-y-6">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-sm uppercase tracking-widest text-slate-400 flex items-center space-x-2 mb-8">
                <Code2 className="w-4 h-4" />
                <span>Feature Tensors</span>
              </h2>
              
              <div className="space-y-8">
                {[
                  { label: "ATTENDANCE", val: attendance, set: setAttendance, color: "text-indigo-400", hex: "#818CF8" },
                  { label: "ASSIGNMENT", val: assignment, set: setAssignment, color: "text-fuchsia-400", hex: "#E879F9" },
                  { label: "TEST SCORE", val: test, set: setTest, color: "text-cyan-400", hex: "#22D3EE" }
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="flex justify-between items-baseline mb-2">
                      <label className="text-xs font-bold text-slate-500">{item.label}</label>
                      <span className={`text-xl font-bold ${item.color}`}>{item.val}</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={item.val} onChange={(e) => item.set(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer outline-none relative z-10"
                      style={{
                        background: `linear-gradient(to right, ${item.hex} ${item.val}%, #1E293B ${item.val}%)`
                      }}
                    />
                    <style dangerouslySetInnerHTML={{__html: `
                      input[type=range]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        height: 16px; width: 16px; border-radius: 50%;
                        background: ${item.hex}; box-shadow: 0 0 10px ${item.hex};
                        transition: transform 0.1s;
                      }
                      input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.3); }
                    `}} />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Terminal Log */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 flex-grow font-mono text-[11px] overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
              <h3 className="text-slate-500 mb-4 flex items-center space-x-2 border-b border-white/5 pb-2">
                <Terminal className="w-4 h-4" />
                <span>stdout // network.log</span>
              </h3>
              <div className="space-y-2 h-40 overflow-y-auto">
                <AnimatePresence>
                  {logs.map((log, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`break-all ${log.type === 'error' ? 'text-rose-400' : log.type === 'success' ? 'text-emerald-400' : 'text-slate-400'}`}
                    >
                      <span className="text-slate-600">[{log.time}]</span> {log.msg}
                    </motion.div>
                  ))}
                  {loading && (
                    <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity }} className="text-indigo-400">
                      &gt; Computing fuzzy layer matrix...
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* CENTER: Hybrid Architecture visualization & Prediction */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* The WOW Factor Prediction Output */}
            <div className={`bg-white/[0.02] border ${theme.border} rounded-2xl p-8 backdrop-blur-md relative overflow-hidden transition-all duration-500 flex flex-col items-center justify-center min-h-[300px]`}>
              <div className={`absolute inset-0 bg-gradient-to-b ${theme.bg} to-transparent opacity-20`}></div>
              
              <div className="w-full flex justify-between items-center mb-4 absolute top-6 px-8 text-xs text-slate-500 uppercase tracking-widest">
                <span>Model Inference</span>
                <span>Conf: {prediction ? prediction.confidence.toFixed(2) : '--'}%</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div 
                  key={prediction ? prediction.nn_prediction : 'none'}
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative z-10 text-center"
                >
                  <h2 className={`text-7xl lg:text-9xl font-black uppercase tracking-tighter ${theme.text} drop-shadow-[0_0_30px_rgba(currentColor)]`}>
                    {prediction ? prediction.nn_prediction : '---'}
                  </h2>
                </motion.div>
              </AnimatePresence>
              
              {prediction && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                  className="absolute bottom-6 px-6 py-2 bg-black/40 rounded-full border border-white/10 text-sm flex items-center space-x-3 text-white backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Defuzzified Score: <strong>{prediction.fuzzy_score.toFixed(2)}</strong></span>
                </motion.div>
              )}
            </div>

            {/* Neural Topology Visualization Graphic */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-xl flex-grow relative overflow-hidden">
               <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-6 flex justify-between">
                 <span>Architecture Flow</span>
                 <span className="text-indigo-400">Fuzzy → Neural</span>
               </h3>
               
               {/* Abstract Network Graphic */}
               <div className="w-full h-[150px] relative flex justify-between items-center px-4">
                  {/* Lines */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
                      {loading ? (
                        <path d="M10,50 Q40,10 50,50 T90,50" fill="none" stroke="#818CF8" strokeWidth="1" className="animate-pulse flex" strokeDasharray="2" />
                      ) : (
                         <path d="M10,50 L50,50 L90,50" fill="none" stroke="#64748B" strokeWidth="0.5" />
                      )}
                      <path d="M10,20 L30,50 L10,80" fill="none" stroke="#64748B" strokeWidth="0.5" />
                      <path d="M90,20 L70,50 L90,80" fill="none" stroke="#64748B" strokeWidth="0.5" />
                    </svg>
                  </div>

                  {/* Nodes */}
                  <div className="flex flex-col space-y-6 z-10">
                    <div className="w-4 h-4 bg-indigo-500 rounded-full shadow-[0_0_15px_#818CF8]"></div>
                    <div className="w-4 h-4 bg-fuchsia-500 rounded-full shadow-[0_0_15px_#E879F9]"></div>
                    <div className="w-4 h-4 bg-cyan-500 rounded-full shadow-[0_0_15px_#22D3EE]"></div>
                  </div>
                  
                  <div className="w-12 h-12 border-2 border-indigo-400/50 rounded-lg flex items-center justify-center bg-indigo-900/30 backdrop-blur-md z-10 relative">
                    <div className="text-[9px] text-indigo-300 font-bold uppercase rotation-90 text-center">Fuzzy<br/>Engine</div>
                    {loading && <div className="absolute inset-0 border border-indigo-400 animate-ping rounded-lg"></div>}
                  </div>

                  <div className="w-16 h-16 border-2 border-emerald-400/50 rounded-full flex items-center justify-center bg-emerald-900/30 backdrop-blur-md z-10 relative">
                    <div className="text-[10px] text-emerald-300 font-bold uppercase text-center">Neural<br/>Net</div>
                    {loading && <div className="absolute inset-0 border border-emerald-400 animate-spin rounded-full" style={{ borderTopColor: 'transparent' }}></div>}
                  </div>

                  <div className={`w-6 h-6 rounded-sm ${prediction ? getTheme(prediction.nn_prediction).bg : 'bg-slate-700'} border ${prediction ? getTheme(prediction.nn_prediction).border : 'border-slate-500'} z-10`} />
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Data Viz */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            
            {/* Softmax Confidence Matrix */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-xl">
              <h3 className="text-xs uppercase tracking-widest text-slate-500 flex items-center space-x-2 mb-6">
                <Cpu className="w-4 h-4" />
                <span>Softmax Activation</span>
              </h3>
              
              <div className="space-y-5">
                {prediction ? (
                  ['Good', 'Average', 'Poor'].map((cls) => {
                    const prob = prediction.probabilities[cls] * 100;
                    const colors = { Poor: 'bg-rose-500', Average: 'bg-amber-400', Good: 'bg-emerald-400' };
                    return (
                      <div key={cls}>
                        <div className="flex justify-between items-center text-xs font-medium mb-2">
                          <span className="text-slate-400 uppercase tracking-wider">{cls}</span>
                          <span className="text-white font-mono">{prob.toFixed(2)}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${prob}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`h-full ${colors[cls]} shadow-[0_0_10px_currentColor]`}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-32 flex items-center justify-center text-white/20 text-xs italic">Awaiting tensor payload...</div>
                )}
              </div>
            </div>

            {/* Recharts Fuzzy Set Matrix */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-xl flex-grow flex flex-col">
              <h3 className="text-xs uppercase tracking-widest text-slate-500 flex items-center space-x-2 mb-4">
                <Activity className="w-4 h-4" />
                <span>Fuzzy Logic Manifold</span>
              </h3>
              
              <div className="flex-grow w-full min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={membershipData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="score" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" name="Poor" dataKey="poor" stroke="#F43F5E" strokeWidth={2} dot={false} isAnimationActive={false} />
                    <Line type="monotone" name="Average" dataKey="average" stroke="#FBBF24" strokeWidth={2} dot={false} isAnimationActive={false} />
                    <Line type="monotone" name="Good" dataKey="good" stroke="#10B981" strokeWidth={2} dot={false} isAnimationActive={false} />
                    
                    {prediction && (
                      <ReferenceLine x={prediction.fuzzy_score} stroke="#fff" strokeWidth={1} strokeDasharray="3 3" />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
