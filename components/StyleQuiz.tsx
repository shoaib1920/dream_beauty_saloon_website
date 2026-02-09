
import React, { useState } from 'react';
import { Sparkles, X, ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const StyleQuiz: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    {
      id: 'occasion',
      text: "What's the occasion?",
      options: ['Everyday Slay', 'Big Graduation', 'Wedding/Event', 'Just for fun']
    },
    {
      id: 'length',
      text: "Current hair length?",
      options: ['Natural/Short', 'Medium', 'Long', 'Not sure']
    },
    {
      id: 'vibe',
      text: "Desired vibe?",
      options: ['Bold & Artistic', 'Classy & Simple', 'Trendy & Modern', 'Low Maintenance']
    }
  ];

  const handleSelect = (option: string) => {
    setAnswers({ ...answers, [questions[step - 1].id]: option });
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setStep(4); // Result step
    }
  };

  const getRecommendation = () => {
    if (answers.occasion === 'Wedding/Event') return { name: 'Full Glam Makeup & Frontal Install', link: '/service/m3' };
    if (answers.vibe === 'Low Maintenance') return { name: 'Medium Knotless Braids', link: '/service/b2' };
    if (answers.occasion === 'Everyday Slay') return { name: 'Box Braids with Acrylic Nails', link: '/service/b1' };
    return { name: 'Signature Creative Cornrows', link: '/service/b3' };
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-charcoal transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-12">
          {step <= questions.length ? (
            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-gold text-[10px] font-bold uppercase tracking-[0.4em]">Step {step} of 3</p>
                <h3 className="text-3xl font-cinzel font-bold text-charcoal">{questions[step - 1].text}</h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {questions[step - 1].options.map(option => (
                  <button
                    key={option}
                    onClick={() => handleSelect(option)}
                    className="flex justify-between items-center w-full px-8 py-5 rounded-2xl bg-gray-50 hover:bg-gold hover:text-white transition-all text-left font-bold text-sm group"
                  >
                    {option}
                    <ChevronRight size={18} className="text-gold group-hover:text-white transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center space-y-8 py-4">
              <div className="inline-block p-4 bg-gold/10 rounded-full text-gold">
                <Sparkles size={48} />
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-cinzel font-bold text-charcoal">Your Match!</h3>
                <p className="text-gray-500 font-light">Based on your style profile, we recommend:</p>
                <div className="p-6 bg-purple-deep rounded-3xl text-white">
                  <p className="text-2xl font-bold italic">"{getRecommendation().name}"</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Link 
                  to={getRecommendation().link} 
                  onClick={onClose}
                  className="bg-gold text-white py-5 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all"
                >
                  View Service Details
                </Link>
                <button onClick={() => setStep(1)} className="text-xs text-gray-400 font-bold uppercase tracking-widest hover:text-gold transition-colors">
                  Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StyleQuiz;
