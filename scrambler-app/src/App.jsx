import React, { useState, useEffect, useRef } from 'react';
import {
  Wrench, Droplets, RefreshCw, MessageSquare,
  Download, Moon, Sun, AlertTriangle, CheckCircle,
  Info, ChevronRight, Settings, Send, Loader2, MonitorSmartphone
} from 'lucide-react';

// --- SVGs & Graphics ---

const ScramblerBikeGraphic = () => (
  <svg viewBox="0 0 500 300" className="w-full h-auto drop-shadow-2xl mb-6">
    <defs>
      <linearGradient id="tanFrame" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e5d3b3" /> {/* Desert Tan Light */}
        <stop offset="100%" stopColor="#c7b18b" /> {/* Desert Tan Dark */}
      </linearGradient>
    </defs>

    {/* Wheels (Fat Tires) */}
    <circle cx="110" cy="210" r="45" fill="none" stroke="#27272a" strokeWidth="22" strokeDasharray="6 4" />
    <circle cx="110" cy="210" r="34" fill="none" stroke="#18181b" strokeWidth="12" />
    <circle cx="110" cy="210" r="28" fill="none" stroke="#52525b" strokeWidth="1" />

    <circle cx="110" cy="210" r="14" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="3 1" />

    <circle cx="390" cy="210" r="45" fill="none" stroke="#27272a" strokeWidth="22" strokeDasharray="6 4" />
    <circle cx="390" cy="210" r="34" fill="none" stroke="#18181b" strokeWidth="12" />
    <circle cx="390" cy="210" r="28" fill="none" stroke="#52525b" strokeWidth="1" />

    <circle cx="390" cy="210" r="16" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="3 1" /> {/* Front Rotor Highlight */}

    {/* Rear Swingarm & Shock */}
    <line x1="110" y1="210" x2="230" y2="210" stroke="#18181b" strokeWidth="10" strokeLinecap="round" />
    <line x1="110" y1="210" x2="160" y2="160" stroke="#18181b" strokeWidth="8" strokeLinecap="round" />
    <line x1="160" y1="160" x2="200" y2="110" stroke="#18181b" strokeWidth="12" strokeLinecap="round" />
    <line x1="160" y1="160" x2="200" y2="110" stroke="#52525b" strokeWidth="18" strokeDasharray="4 6" /> {/* Coil Spring Effect */}

    {/* Frame (Desert Tan) */}
    <line x1="130" y1="110" x2="350" y2="110" stroke="url(#tanFrame)" strokeWidth="14" strokeLinecap="round" /> {/* Top Tube */}
    <line x1="340" y1="110" x2="230" y2="210" stroke="url(#tanFrame)" strokeWidth="16" strokeLinecap="round" /> {/* Downtube */}
    <line x1="200" y1="110" x2="230" y2="210" stroke="url(#tanFrame)" strokeWidth="12" strokeLinecap="round" /> {/* Seat Tube structure */}

    {/* Branding Text */}
    <text x="255" y="170" transform="rotate(-48 275 160)" fill="#18181b" fontSize="16" fontWeight="900" fontFamily="sans-serif">fatboy</text>
    <text x="210" y="105" fill="#18181b" fontSize="11" fontStyle="italic" fontWeight="bold" fontFamily="sans-serif">SCRAMBLER</text>

    {/* Battery Box & Rear Rack */}
    <rect x="140" y="117" width="70" height="35" rx="2" fill="#18181b" />
    <rect x="140" y="125" width="70" height="4" fill="#3f3f46" />
    <line x1="50" y1="105" x2="130" y2="105" stroke="#18181b" strokeWidth="6" strokeLinecap="round" /> {/* Rack */}
    <line x1="80" y1="105" x2="130" y2="140" stroke="#18181b" strokeWidth="4" /> {/* Rack Support */}

    {/* Bench Seat */}
    <rect x="120" y="90" width="110" height="20" rx="6" fill="#18181b" />
    <path d="M 120 95 Q 175 85 230 95 L 230 110 L 120 110 Z" fill="#27272a" />

    {/* Front Fork & Headlight (Halo) */}
    <line x1="390" y1="210" x2="360" y2="110" stroke="#18181b" strokeWidth="10" strokeLinecap="round" /> {/* Lower Fork */}
    <line x1="375" y1="160" x2="345" y2="45" stroke="#18181b" strokeWidth="12" strokeLinecap="round" /> {/* Upper Fork */}
    <line x1="375" y1="160" x2="360" y2="110" stroke="#27272a" strokeWidth="18" strokeLinecap="round" /> {/* Fork Boot */}

    {/* Signature Halo Headlight */}
    <circle cx="370" cy="100" r="18" fill="#18181b" />
    <circle cx="370" cy="100" r="14" fill="none" stroke="#ffffff" strokeWidth="4" />
    <circle cx="370" cy="100" r="5" fill="#e2e8f0" />

    {/* Fenders */}
    <path d="M 345 160 Q 370 135 405 145" fill="none" stroke="#18181b" strokeWidth="8" strokeLinecap="round" />
    <path d="M 80 160 Q 110 120 140 145" fill="none" stroke="#18181b" strokeWidth="8" strokeLinecap="round" />

    {/* Crank & Drivetrain */}
    <circle cx="230" cy="210" r="18" fill="#18181b" />
    <circle cx="230" cy="210" r="14" fill="none" stroke="#3f3f46" strokeWidth="2" />
    <line x1="230" y1="210" x2="220" y2="245" stroke="#27272a" strokeWidth="6" strokeLinecap="round" />
    <rect x="205" y="245" width="30" height="8" rx="3" fill="#18181b" />
    <line x1="110" y1="205" x2="230" y2="205" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="3 2" /> {/* Chain Top */}
    <line x1="110" y1="215" x2="230" y2="215" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="3 2" /> {/* Chain Bottom */}

    {/* High-Rise Handlebars */}
    <line x1="345" y1="45" x2="320" y2="20" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
    <line x1="320" y1="20" x2="350" y2="15" stroke="#18181b" strokeWidth="8" strokeLinecap="round" />
    <line x1="330" y1="16" x2="310" y2="25" stroke="#52525b" strokeWidth="4" strokeLinecap="round" /> {/* Brake Lever */}

    {/* Front Brake Caliper Highlight */}
    <rect x="370" y="180" width="16" height="26" rx="4" fill="#ef4444" transform="rotate(-15 370 180)" />
  </svg>
);

const CaliperGraphic = () => (
  <svg viewBox="0 0 400 250" className="w-full h-auto mb-4 bg-slate-100 dark:bg-slate-800 rounded-xl p-4">
    {/* Rotor Cross Section */}
    <rect x="195" y="40" width="10" height="170" fill="#cbd5e1" />
    {/* Caliper Body */}
    <path d="M 120 60 L 280 60 C 290 60 300 70 300 80 L 300 170 C 300 180 290 190 280 190 L 120 190 C 110 190 100 180 100 170 L 100 80 C 100 70 110 60 120 60 Z" fill="#3f3f46" />
    {/* Pistons */}
    <rect x="140" y="100" width="30" height="50" fill="#94a3b8" />
    <rect x="230" y="100" width="30" height="50" fill="#94a3b8" />
    {/* Brake Pads */}
    <rect x="175" y="90" width="15" height="70" rx="2" fill="#b45309" />
    <rect x="210" y="90" width="15" height="70" rx="2" fill="#b45309" />
    {/* Retaining Pin */}
    <line x1="160" y1="75" x2="240" y2="75" stroke="#fcd34d" strokeWidth="4" strokeLinecap="round" />
    {/* Arrows showing pad insertion */}
    <path d="M 182 20 L 182 70 M 175 60 L 182 70 L 189 60" fill="none" stroke="#f97316" strokeWidth="4" />
    <path d="M 217 20 L 217 70 M 210 60 L 217 70 L 224 60" fill="none" stroke="#f97316" strokeWidth="4" />
    <text x="200" y="230" textAnchor="middle" fill="currentColor" className="text-sm font-semibold">Caliper Top-Down View</text>
  </svg>
);

const BleedGraphic = () => (
  <svg viewBox="0 0 400 250" className="w-full h-auto mb-4 bg-slate-100 dark:bg-slate-800 rounded-xl p-4">
    {/* Lever Body */}
    <path d="M 150 150 L 250 150 C 260 150 270 140 270 130 L 270 100 C 270 90 260 80 250 80 L 150 80 C 140 80 130 90 130 100 L 130 130 C 130 140 140 150 150 150 Z" fill="#3f3f46" />
    <path d="M 130 110 L 80 130 C 70 135 60 130 60 120 L 60 110 C 60 100 70 95 80 100 L 130 110" fill="#18181b" />
    {/* Bleed Cup */}
    <path d="M 180 80 L 170 30 L 230 30 L 220 80 Z" fill="#bae6fd" stroke="#0ea5e9" strokeWidth="3" opacity="0.8" />
    {/* Bubbles in cup */}
    <circle cx="190" cy="60" r="4" fill="#ffffff" />
    <circle cx="210" cy="45" r="5" fill="#ffffff" />
    <circle cx="200" cy="70" r="3" fill="#ffffff" />
    {/* Syringe (Bottom Caliper) */}
    <path d="M 230 150 L 230 220 L 260 220 L 260 150" fill="#bae6fd" stroke="#0ea5e9" strokeWidth="3" opacity="0.8" />
    <rect x="240" y="220" width="10" height="20" fill="#94a3b8" />
    {/* Flow Arrow */}
    <path d="M 245 200 L 245 160 M 235 170 L 245 160 L 255 170" fill="none" stroke="#059669" strokeWidth="4" />
    <text x="200" y="240" textAnchor="middle" fill="currentColor" className="text-sm font-semibold">Mineral Oil Flow (Bottom to Top)</text>
  </svg>
);

// --- Main Application ---

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', content: "Hi! I'm your Fatboy Scrambler virtual mechanic. I know everything about bleeding brakes, bedding in rotors, and pad replacement. What do you need help with?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize Theme and PWA
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }

    // Generate and inject PWA manifest dynamically
    const manifest = {
      name: "Fatboy Scrambler Guide",
      short_name: "Fatboy Guide",
      description: "Maintenance guide for Fatboy Scrambler eBikes",
      start_url: "/",
      display: "standalone",
      background_color: darkMode ? "#18181b" : "#f8fafc",
      theme_color: "#f97316",
      icons: [{
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f97316' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'/%3E%3Ccircle cx='12' cy='13' r='3'/%3E%3C/svg%3E",
        sizes: "192x192",
        type: "image/svg+xml"
      }]
    };
    const stringManifest = JSON.stringify(manifest);
    const blob = new Blob([stringManifest], { type: 'application/json' });
    const manifestURL = URL.createObjectURL(blob);
    let link = document.querySelector('link[rel="manifest"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'manifest';
      document.head.appendChild(link);
    }
    link.href = manifestURL;

    // PWA Install Prompt Listener
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [darkMode]);

  // Apply Dark Mode Class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll Chat to Bottom
  useEffect(() => {
    if (activeTab === 'assistant' && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, activeTab, isTyping]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') setDeferredPrompt(null);
    } else {
      alert("To install this app, tap the Share icon in your browser and select 'Add to Home Screen'.");
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  // Chat API Handler
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: 'user', content: chatInput };
    setChatHistory(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    const apiKey = ""; // Provided by execution environment
    const systemPrompt = "You are an expert mechanic specializing in the 'Fatboy Scrambler' electric bike. You provide accurate, concise, and safety-focused advice on hydraulic brakes, mineral oil bleeding, pad replacement, and bedding-in procedures. Use Markdown for formatting.";

    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=" + apiKey, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: chatInput }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      const botText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm having trouble thinking right now. Please try again.";

      setChatHistory(prev => [...prev, { role: 'assistant', content: botText }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "Network error connecting to the mechanic AI. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const parseMarkdown = (text) => {
    const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return bolded.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        <span dangerouslySetInnerHTML={{ __html: line }} />
        {i !== text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  const tabs = [
    { id: 'overview', icon: <Info className="w-5 h-5" />, label: 'Overview' },
    { id: 'pads', icon: <Wrench className="w-5 h-5" />, label: 'Change Pads' },
    { id: 'bleed', icon: <Droplets className="w-5 h-5" />, label: 'Hydraulic Bleed' },
    { id: 'bedding', icon: <RefreshCw className="w-5 h-5" />, label: 'Bedding In' },
    { id: 'assistant', icon: <MessageSquare className="w-5 h-5" />, label: 'Ask AI' },
  ];

  return (
    <div className={"min-h-screen font-sans transition-colors duration-300 " + (darkMode ? "dark bg-zinc-950 text-zinc-100" : "bg-slate-50 text-slate-800")}>

      {/* Header - Hidden during PDF Print */}
      <header className="print:hidden sticky top-0 z-50 bg-gradient-to-r from-zinc-900 to-zinc-800 shadow-lg text-white">
        <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500 rounded-lg shadow-inner">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">FATBOY <span className="text-orange-500">SCRAMBLER</span></h1>
              <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Brake Maintenance Protocol</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handlePrintPdf} className="p-2 rounded-full hover:bg-zinc-700 transition flex items-center gap-2 text-sm bg-zinc-800 border border-zinc-600">
              <Download className="w-4 h-4" /> <span className="hidden sm:inline">PDF</span>
            </button>
            <button onClick={handleInstallClick} className="p-2 rounded-full hover:bg-zinc-700 transition flex items-center gap-2 text-sm bg-zinc-800 border border-zinc-600">
              <MonitorSmartphone className="w-4 h-4" /> <span className="hidden sm:inline">Install App</span>
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-zinc-700 transition bg-zinc-800 border border-zinc-600">
              {darkMode ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4 text-blue-300" />}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-4xl mx-auto px-2 pb-2 overflow-x-auto hide-scrollbar">
          <div className="flex space-x-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={"flex items-center gap-2 px-4 py-2.5 rounded-lg whitespace-nowrap font-medium transition-all duration-200 " + (activeTab === tab.id ? "bg-orange-500 text-white shadow-md shadow-orange-900/20" : "text-zinc-400 hover:text-white hover:bg-zinc-700/50")}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 pb-24">

        {/* --- TAB: OVERVIEW --- */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold mb-2 text-zinc-900 dark:text-white">Master Your Machine</h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                The Fatboy Scrambler demands high-performance stopping power. Follow these strict protocols to maintain your hydraulic disc brakes for optimal safety and control.
              </p>
            </div>

            <ScramblerBikeGraphic />

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><CheckCircle className="text-emerald-500 w-5 h-5"/> Required Tools</h3>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Allen key set (2mm, 4mm, 5mm)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Hydraulic Bleed Kit (Syringe & Cup)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> High-Quality Mineral Oil</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Clean lint-free rags & Isopropyl alcohol</li>
                </ul>
              </div>
              <div className="bg-red-50 dark:bg-red-950/30 p-6 rounded-2xl border border-red-200 dark:border-red-900">
                <h3 className="font-bold text-lg text-red-700 dark:text-red-400 mb-3 flex items-center gap-2"><AlertTriangle className="w-5 h-5"/> Critical Warnings</h3>
                <p className="text-sm text-red-600 dark:text-red-300 mb-2">
                  <strong>Never use DOT fluid.</strong> Fatboy Scrambler brakes use Mineral Oil. DOT fluid will destroy the rubber seals.
                </p>
                <p className="text-sm text-red-600 dark:text-red-300">
                  <strong>Protect your pads.</strong> Remove brake pads before handling any hydraulic fluid. Contaminated pads cannot be saved and must be replaced.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: PAD REPLACEMENT --- */}
        {activeTab === 'pads' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-2xl font-bold border-b-2 border-orange-500 pb-2 inline-block">Brake Pad Replacement</h2>
            <CaliperGraphic />

            <div className="space-y-4">
              {[
                { title: "Remove the Wheel", text: "Shift to the smallest cog (rear). Loosen the axle and drop the wheel out of the frame. This gives you clear access to the caliper." },
                { title: "Remove Old Pads", text: "Use needle-nose pliers to straighten the cotter pin or a 3mm hex to remove the retaining bolt. Slide the old pads and spring out from the top of the caliper." }
              ].map((step, idx) => (
                <div key={idx} className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100">{step.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
