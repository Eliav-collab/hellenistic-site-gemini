
import React, { useState, useRef, useEffect } from 'react';
import { Message } from './types';
import { sendChatMessage } from './services/geminiService';
import GreekPattern from './components/GreekPattern';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: 'שלום! אני הלניסטוס. אליאב הזמין אותי לכאן כדי לחלוק עמכם את חוכמת התקופה ההלניסטית. על מה תרצו להעמיק היום?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await sendChatMessage(input, history);
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response,
        timestamp: new Date()
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 2).toString(),
        role: 'model',
        text: 'חלה שגיאה בחיבור לספריית אלכסנדריה. נסה שוב מאוחר יותר.',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#f4f1ea] text-slate-900 overflow-hidden font-['Assistant']">
      {/* Sidebar Knowledge Base (Desktop) */}
      <aside className={`fixed inset-y-0 right-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l-2 border-amber-200 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} lg:relative lg:translate-x-0 lg:flex lg:flex-col`}>
        <div className="p-6 overflow-y-auto h-full">
          <div className="flex justify-between items-center mb-6 lg:hidden">
            <button onClick={() => setIsSidebarOpen(false)} className="text-amber-900 font-bold">סגור ✕</button>
          </div>
          <h2 className="text-2xl font-bold text-amber-900 greek-font mb-4 border-b-2 border-amber-100 pb-2">תוכן האתר</h2>
          <nav className="space-y-4 text-sm text-amber-800">
            <div className="p-3 bg-amber-50 rounded border border-amber-100">
              <h3 className="font-bold">🏛️ מיזוג תרבויות</h3>
              <p>השילוב המופלא בין המערב למזרח.</p>
            </div>
            <div className="p-3 bg-amber-50 rounded border border-amber-100">
              <h3 className="font-bold">👑 ממלכות היורשים</h3>
              <p>תלמי, סלאוקוס ואנטיוכוס.</p>
            </div>
            <div className="p-3 bg-amber-50 rounded border border-amber-100">
              <h3 className="font-bold">🧠 מדע ופילוסופיה</h3>
              <p>מארכימדס ועד אפיקורוס.</p>
            </div>
            <div className="p-3 bg-amber-50 rounded border border-amber-100">
              <h3 className="font-bold">⚔️ מרד החשמונאים</h3>
              <p>ההתנגשות בין יהודה ליוון.</p>
            </div>
          </nav>
          <div className="mt-10 opacity-30">
            <img src="https://www.transparenttextures.com/patterns/greek-vase.png" alt="Greek Pattern" />
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative">
        <header className="bg-amber-900 text-amber-50 p-4 shadow-lg flex justify-between items-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <GreekPattern />
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-amber-800 rounded"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-2xl font-bold tracking-widest greek-font uppercase">האתר של אליאב</h1>
            <p className="text-xs italic text-amber-200">מומחה ה-AI להלניזם</p>
          </div>
          <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-900 font-bold border-2 border-amber-400">א</div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar" style={{ backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end animate-fade-in'}`}>
              <div className={`max-w-[85%] md:max-w-[70%] p-5 rounded-2xl shadow-md relative ${
                msg.role === 'user' 
                ? 'bg-amber-700 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border-t-4 border-amber-500'
              }`}>
                {msg.role === 'model' && (
                  <div className="absolute -top-3 -right-3 bg-amber-500 text-white p-1 rounded-full text-[10px] font-bold uppercase px-2 shadow">הלניסטוס</div>
                )}
                <p className="leading-relaxed text-lg">{msg.text}</p>
                <div className={`text-[10px] mt-2 opacity-60 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-end">
              <div className="bg-white p-4 rounded-xl shadow-inner border border-amber-100 flex items-center gap-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
                <span className="text-amber-800 text-sm italic">מפענח את הפפירוס...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 bg-white border-t-2 border-amber-100">
          <div className="max-w-4xl mx-auto flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="שאל אותי על אלכסנדר, אוקלידס או החשמונאים..."
              className="flex-1 p-4 rounded-xl border-2 border-amber-50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200 transition-all text-lg"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-amber-900 text-amber-50 px-8 py-4 rounded-xl hover:bg-amber-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-lg active:scale-95"
            >
              שלח
            </button>
          </div>
          <div className="mt-4 opacity-10">
            <GreekPattern />
          </div>
        </footer>
      </div>

      <style>{`
        .greek-font { font-family: 'Frank Ruhl Libre', serif; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d4d4d8; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a1a1aa; }
      `}</style>
    </div>
  );
};

export default App;
