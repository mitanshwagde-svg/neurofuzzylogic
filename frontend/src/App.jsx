import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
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
    if (predClass === 'Poor') return { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
    if (predClass === 'Average') return { text: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200' };
    if (predClass === 'Good') return { text: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
    return { text: 'text-slate-500', bg: 'bg-white', border: 'border-slate-200' };
  };

  const theme = prediction ? getTheme(prediction.nn_prediction) : getTheme('');

  return (
    <div className="min-h-screen relative font-sans bg-slate-50 text-slate-800 selection:bg-blue-200">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
          <div className="flex items-center space-x-4">
            <div className="p-2.5 bg-blue-100 rounded-xl border border-blue-200">
              <Network className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-3">
                <span>nuro&amp;fuzzylogic</span>
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-blue-100 text-blue-700 border border-blue-200">
                  v2.0 Model
                </span>
              </h1>
              <p className="text-sm text-slate-500 mt-1">Recruiter Dashboard // Real-time ML Inference</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span>System Online</span>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
          
          {/* LEFT COLUMN: Controls & System Logs */}
          <div className="lg:col-span-1 flex flex-col space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-sm uppercase font-bold tracking-widest text-slate-400 flex items-center space-x-2 mb-6">
                <Code2 className="w-4 h-4" />
                <span>Feature Variables</span>
              </h2>
              
              <div className="space-y-8">
                {[
                  { label: "ATTENDANCE", val: attendance, set: setAttendance, color: "text-blue-600", hex: "#2563EB", track: "bg-blue-100" },
                  { label: "ASSIGNMENT", val: assignment, set: setAssignment, color: "text-green-600", hex: "#16A34A", track: "bg-green-100" },
                  { label: "TEST SCORE", val: test, set: setTest, color: "text-red-600", hex: "#DC2626", track: "bg-red-100" }
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="flex justify-between items-baseline mb-2">
                      <label className="text-sm font-semibold text-slate-600">{item.label}</label>
                      <span className={`text-2xl font-bold ${item.color}`}>{item.val}</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={item.val} onChange={(e) => item.set(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer outline-none relative z-10 shadow-inner"
                      style={{
                        background: `linear-gradient(to right, ${item.hex} ${item.val}%, #F1F5F9 ${item.val}%)`
                      }}
                    />
                    <style dangerouslySetInnerHTML={{__html: `
                      input[type=range]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        height: 20px; width: 20px; border-radius: 50%;
                        background: ${item.hex}; box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                        border: 2px solid white;
                        transition: transform 0.1s;
                      }
                      input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.1); }
                    `}} />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Terminal Log */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex-grow font-mono text-[11px] overflow-hidden shadow-md relative text-slate-300">
              <h3 className="text-slate-400 mb-4 flex items-center space-x-2 border-b border-slate-700 pb-2">
                <Terminal className="w-4 h-4" />
                <span>stdout // network.log</span>
              </h3>
              <div className="space-y-2 h-48 overflow-y-auto pr-2">
                <AnimatePresence>
                  {logs.map((log, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`break-all ${log.type === 'error' ? 'text-red-400' : log.type === 'success' ? 'text-green-400' : 'text-blue-300'}`}
                    >
                      <span className="text-slate-500">[{log.time}]</span> {log.msg}
                    </motion.div>
                  ))}
                  {loading && (
                    <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity }} className="text-slate-400">
                      &gt; Computing fuzzy layer matrix...
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Output & Visualization */}
          <div className="lg:col-span-2 flex flex-col space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prediction Output */}
              <div className={`bg-white border ${theme.border} rounded-2xl p-8 shadow-sm relative overflow-hidden transition-colors duration-500 flex flex-col items-center justify-center min-h-[260px] md:min-h-auto`}>
                <div className={`absolute inset-0 ${theme.bg} opacity-50`}></div>
                
                <div className="w-full flex justify-between items-center mb-4 absolute top-6 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest z-10">
                  <span>Inference Output</span>
                  <span>Conf: {prediction ? prediction.confidence.toFixed(2) : '--'}%</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div 
                    key={prediction ? prediction.nn_prediction : 'none'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 text-center mt-4"
                  >
                    <h2 className={`text-6xl md:text-7xl font-black uppercase tracking-tight ${theme.text}`}>
                      {prediction ? prediction.nn_prediction : '---'}
                    </h2>
                  </motion.div>
                </AnimatePresence>
                
                {prediction && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                    className="absolute bottom-6 px-6 py-2 bg-white rounded-full border border-slate-200 text-sm flex items-center space-x-3 text-slate-700 shadow-sm z-10"
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Defuzzified Score: <strong className="text-slate-900">{prediction.fuzzy_score.toFixed(2)}</strong></span>
                  </motion.div>
                )}
              </div>

              {/* Softmax Confidence Matrix */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-center">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center space-x-2 mb-6">
                  <Cpu className="w-4 h-4" />
                  <span>Softmax Probabilities</span>
                </h3>
                
                <div className="space-y-5">
                  {prediction ? (
                    ['Good', 'Average', 'Poor'].map((cls) => {
                      const prob = prediction.probabilities[cls] * 100;
                      const colors = { Poor: 'bg-red-500', Average: 'bg-amber-400', Good: 'bg-green-500' };
                      const bgColors = { Poor: 'bg-red-100', Average: 'bg-amber-100', Good: 'bg-green-100' };
                      return (
                        <div key={cls}>
                          <div className="flex justify-between items-center text-sm font-semibold mb-2">
                            <span className="text-slate-600">{cls}</span>
                            <span className="text-slate-800">{prob.toFixed(1)}%</span>
                          </div>
                          <div className={`w-full h-2.5 ${bgColors[cls]} rounded-full overflow-hidden`}>
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${prob}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={`h-full ${colors[cls]}`}
                            />
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="h-32 flex items-center justify-center text-slate-400 text-sm italic">Awaiting tensor payload...</div>
                  )}
                </div>
              </div>
            </div>

            {/* Architecture Flow */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
               <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex justify-between">
                 <span>Architecture Flow</span>
                 <span className="text-blue-500">Fuzzy → Neural</span>
               </h3>
               
               <div className="w-full h-[120px] relative flex justify-between items-center px-4 md:px-12">
                  {/* Lines */}
                  <div className="absolute inset-0 flex items-center justify-center px-8 md:px-16">
                    <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                      {loading ? (
                        <path d="M10,50 Q40,10 50,50 T90,50" fill="none" stroke="#3B82F6" strokeWidth="2" className="animate-pulse flex" strokeDasharray="4" />
                      ) : (
                         <path d="M10,50 L50,50 L90,50" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                      )}
                      <path d="M10,20 L30,50 L10,80" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                      <path d="M90,20 L70,50 L90,80" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                    </svg>
                  </div>

                  {/* Nodes */}
                  <div className="flex flex-col space-y-4 z-10 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                    <div className="w-4 h-4 bg-blue-500 rounded-full shadow-sm"></div>
                    <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm"></div>
                    <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
                  </div>
                  
                  <div className="w-16 h-16 border-2 border-blue-200 rounded-xl flex items-center justify-center bg-blue-50 z-10 relative shadow-sm">
                    <div className="text-[10px] text-blue-700 font-bold uppercase text-center">Fuzzy<br/>Engine</div>
                    {loading && <div className="absolute inset-0 border-2 border-blue-400 animate-ping rounded-xl"></div>}
                  </div>

                  <div className="w-20 h-20 border-2 border-green-200 rounded-full flex items-center justify-center bg-green-50 z-10 relative shadow-sm">
                    <div className="text-[11px] text-green-700 font-bold uppercase text-center">Neural<br/>Net</div>
                    {loading && <div className="absolute inset-0 border-2 border-green-400 animate-spin rounded-full" style={{ borderTopColor: 'transparent' }}></div>}
                  </div>

                  <div className={`w-8 h-8 rounded-lg ${prediction ? getTheme(prediction.nn_prediction).bg : 'bg-slate-100'} border-2 ${prediction ? getTheme(prediction.nn_prediction).border : 'border-slate-200'} z-10 shadow-sm`} />
               </div>
            </div>

            {/* Recharts Fuzzy Set Matrix -> Changed to BarChart Histogram */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex-grow flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center space-x-2 mb-6">
                <Activity className="w-4 h-4" />
                <span>Fuzzy Logic Distribution (Histogram)</span>
              </h3>
              
              <div className="flex-grow w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={membershipData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }} barCategoryGap={1}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="score" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                      itemStyle={{ color: '#1E293B', fontWeight: 600 }}
                    />
                    <Bar name="Poor" dataKey="poor" fill="#EF4444" radius={[2, 2, 0, 0]} isAnimationActive={false} />
                    <Bar name="Average" dataKey="average" fill="#F59E0B" radius={[2, 2, 0, 0]} isAnimationActive={false} />
                    <Bar name="Good" dataKey="good" fill="#10B981" radius={[2, 2, 0, 0]} isAnimationActive={false} />
                    
                    {prediction && (
                      <ReferenceLine x={prediction.fuzzy_score} stroke="#334155" strokeWidth={2} strokeDasharray="4 4" />
                    )}
                  </BarChart>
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
