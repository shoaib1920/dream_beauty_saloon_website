
import React, { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { getStyleAdvice } from '../services/geminiService';

const StyleAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    const advice = await getStyleAdvice(prompt);
    setResponse(advice);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white rounded-2xl shadow-2xl w-80 max-w-[90vw] overflow-hidden border border-purple-100 animate-in zoom-in duration-200">
          <div className="bg-purple-deep p-4 flex justify-between items-center">
            <h3 className="text-white font-cinzel text-sm">Style Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white"><X size={20} /></button>
          </div>
          <div className="p-4 max-h-64 overflow-y-auto text-sm">
            {response ? (
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed italic">"{response}"</p>
                <button 
                  onClick={() => {setResponse(""); setPrompt("");}}
                  className="text-purple-deep font-bold text-xs"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <p className="text-gray-500 text-xs italic">
                Ask me for advice on braids, makeup, or nails for your next look!
              </p>
            )}
            {loading && <div className="animate-pulse text-gold font-bold text-xs mt-2">Dreaming up a style...</div>}
          </div>
          {!response && !loading && (
            <form onSubmit={handleAsk} className="p-4 border-t flex gap-2">
              <input 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What style suits me?"
                className="flex-grow text-xs border-none bg-gray-50 rounded-lg p-2 focus:ring-1 focus:ring-purple-deep"
              />
              <button className="bg-purple-deep text-white p-2 rounded-lg"><Send size={16} /></button>
            </form>
          )}
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-purple-deep text-white p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-black transition-colors"
        >
          <Sparkles size={20} />
          <span className="text-xs font-bold pr-2">Style AI</span>
        </button>
      )}
    </div>
  );
};

export default StyleAssistant;
