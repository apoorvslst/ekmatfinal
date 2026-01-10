import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, User } from 'lucide-react';

const LokMitra = ({ currentYearResult, scenario }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Namaste! I am LokMitra. I can help you analyze the One Nation One Election simulation data. What would you like to know?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const generateResponse = (query) => {
        const q = query.toLowerCase();

        // Context Data
        const savings = currentYearResult ? (Math.abs(currentYearResult.cumulativeCostSavings) / 1000).toFixed(1) + 'k Crores' : '0';
        const isSavingsNegative = currentYearResult?.cumulativeCostSavings < 0;
        const security = currentYearResult ? (currentYearResult.securityPeakDemand / 1000).toFixed(0) + 'k' : '0';
        const statesPolling = currentYearResult?.electionsScheduled?.length || 0;
        const year = currentYearResult?.year || 'current';

        if (q.includes('hello') || q.includes('hi')) return "Namaste! How can I assist you with the simulation today?";

        if (q.includes('cost') || q.includes('saving') || q.includes('money')) {
            if (isSavingsNegative) {
                return `In ${year}, we are currently in an investment phase with a net negative impact of ₹${savings}. This is due to the initial capital expenditure required for EVMs and security infrastructure.`;
            }
            return `Projected cumulative savings by ${year} are approx ₹${savings}. This efficiency comes from shared logistics and synchronized cycles.`;
        }

        if (q.includes('security') || q.includes('force') || q.includes('police')) {
            return `The peak security demand this year is ${security} personnel. Managing this requires significant coordination between Central Forces (CAPF) and State Police.`;
        }

        if (q.includes('election') || q.includes('poll') || q.includes('state')) {
            if (statesPolling === 0) return `In ${year}, no state elections are scheduled! This is a "Governance Year" where administration can focus solely on development without model code of conduct distractions.`;
            return `There are ${statesPolling} states going to polls in ${year}. This partial alignment is part of the transition strategy.`;
        }

        if (q.includes('governance') || q.includes('days')) {
            return `We have gained ${currentYearResult?.totalGovernanceDaysGained || 0} governance days so far. These are days where the Model Code of Conduct was NOT in force, allowing distinct policy execution.`;
        }

        if (q.includes('evm') || q.includes('machine')) {
            return "EVM requirements scale with the number of polling stations. Sync years require a larger simultaneous inventory, increasing initial CapEx but reducing long-term repetitive transport costs.";
        }

        return "I can answer questions about Cost Savings, Security Depolyment, Governance Days, or the specific election schedule for this year. Try asking 'What are the savings?' or 'How is security managed?'.";
    };

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI delay
        setTimeout(() => {
            const responseText = generateResponse(userMsg.text);
            setMessages(prev => [...prev, { role: 'bot', text: responseText }]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[200] font-sans">
            {/* Expanded Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-200 origin-bottom-right">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-white/20 rounded-full">
                                <Bot size={18} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm leading-tight">LokMitra</h3>
                                <p className="text-[10px] text-indigo-100 opacity-80 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                    Simulation Live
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
                        className="h-80 overflow-y-auto p-4 bg-slate-50 space-y-3"
                    >
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                                </div>
                                <div className={`max-w-[80%] text-xs p-3 rounded-2xl ${msg.role === 'user'
                                    ? 'bg-indigo-600 text-white rounded-tr-none'
                                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                                    <Bot size={12} />
                                </div>
                                <div className="bg-white border border-slate-200 px-3 py-2 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></span>
                                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about savings, staff..."
                            className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-full px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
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
                        Chat with LokMitra
                    </span>
                </button>
            )}
        </div>
    );
};

export default LokMitra;
