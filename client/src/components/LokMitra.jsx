import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, User, Zap } from 'lucide-react';
import axios from 'axios';

const SUGGESTIONS = [
    "Summarize this year's simulation",
    "What are the cost savings?",
    "How is security managed?",
    "Explain the MCC impact",
    "Compare ONOE vs status quo",
];

const LokMitra = ({ currentYearResult, scenario }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Namaste! 🙏 I am **LokMitra**, your AI assistant powered by Gemini. I can analyze the live ONOE simulation data for you. Ask me anything about cost savings, security deployment, governance days, or the election schedule!\n\nTry the quick actions below 👇' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const buildContext = () => {
        if (!currentYearResult) return 'No simulation data available.';
        const savings = currentYearResult.cumulativeCostSavings;
        return JSON.stringify({
            year: currentYearResult.year,
            governanceDaysGained: currentYearResult.totalGovernanceDaysGained,
            cumulativeCostSavings: `₹${Math.abs(savings).toFixed(0)} Cr ${savings < 0 ? '(net investment)' : '(net savings)'}`,
            securityPeakDemand: `${(currentYearResult.securityPeakDemand / 1000).toFixed(0)}k personnel`,
            electionsScheduled: currentYearResult.electionsScheduled?.length || 0,
            statesPolling: currentYearResult.electionsScheduled || [],
            isSyncYear: currentYearResult.isSyncYear,
            warnings: currentYearResult.warnings || [],
            baseYear: scenario?.baseYear,
        });
    };

    const askGemini = async (query) => {
        try {
            const response = await axios.post('http://localhost:5000/api/ask-ai', {
                prompt: query,
                context: buildContext()
            });
            return response.data.answer || "I couldn't generate a response. Please try again.";
        } catch (error) {
            console.error('LokMitra AI Error:', error);
            // Fallback to local response if server is down
            return generateFallbackResponse(query);
        }
    };

    const generateFallbackResponse = (query) => {
        const q = query.toLowerCase();
        const savings = currentYearResult ? `₹${(Math.abs(currentYearResult.cumulativeCostSavings) / 1000).toFixed(1)}k Crores` : '0';
        const security = currentYearResult ? `${(currentYearResult.securityPeakDemand / 1000).toFixed(0)}k` : '0';
        const year = currentYearResult?.year || 'current';

        if (q.includes('cost') || q.includes('saving')) return `In ${year}, cumulative savings are approximately ${savings}. This comes from shared logistics and synchronized election cycles.`;
        if (q.includes('security') || q.includes('force')) return `Peak security demand this year is ${security} personnel, requiring coordination between CAPF and State Police.`;
        if (q.includes('governance') || q.includes('days')) return `We've gained ${currentYearResult?.totalGovernanceDaysGained || 0} governance days so far — days where MCC was NOT in force.`;
        return "⚠️ AI server is offline. I can answer basic questions about Cost Savings, Security, and Governance Days. For detailed analysis, please start the server.";
    };

    const handleSend = async (text) => {
        const query = text || input;
        if (!query.trim()) return;

        const userMsg = { role: 'user', text: query };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        const responseText = await askGemini(query);
        setMessages(prev => [...prev, { role: 'bot', text: responseText }]);
        setIsTyping(false);
    };

    // Simple markdown-like rendering for bold text
    const renderText = (text) => {
        const parts = text.split(/(\*\*[^*]+\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
            }
            return <span key={i}>{part}</span>;
        });
    };

    return (
        <div className="fixed bottom-6 right-6 z-[200] font-sans">
            {/* Expanded Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-200 origin-bottom-right max-h-[80vh]">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-4 flex justify-between items-center text-white shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-white/20 rounded-full">
                                <Bot size={18} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm leading-tight flex items-center gap-1">
                                    LokMitra <Sparkles size={12} className="text-yellow-300" />
                                </h3>
                                <p className="text-[10px] text-indigo-100 opacity-80 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                    Gemini AI • Live Data
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-3 min-h-[200px] max-h-[400px]"
                    >
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                                </div>
                                <div className={`max-w-[80%] text-xs p-3 rounded-2xl whitespace-pre-wrap ${msg.role === 'user'
                                    ? 'bg-indigo-600 text-white rounded-tr-none'
                                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                                    }`}>
                                    {msg.role === 'bot' ? renderText(msg.text) : msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                                    <Bot size={12} />
                                </div>
                                <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.1s]"></span>
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="text-[9px] text-slate-400 ml-1">Analyzing...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Suggestion Chips */}
                    {messages.length <= 2 && (
                        <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto shrink-0">
                            {SUGGESTIONS.slice(0, 3).map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(s)}
                                    disabled={isTyping}
                                    className="shrink-0 text-[9px] px-2.5 py-1.5 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100 hover:bg-indigo-100 transition-colors font-medium disabled:opacity-50 flex items-center gap-1"
                                >
                                    <Zap size={8} /> {s}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !isTyping && handleSend()}
                            placeholder="Ask about savings, staff, MCC..."
                            disabled={isTyping}
                            className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-full px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isTyping}
                            className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* Minimized Trigger Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="group relative w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg shadow-indigo-600/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                >
                    <MessageCircle size={28} />
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
                    </span>

                    {/* Tooltip */}
                    <span className="absolute right-16 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        Chat with LokMitra AI ✨
                    </span>
                </button>
            )}
        </div>
    );
};

export default LokMitra;
