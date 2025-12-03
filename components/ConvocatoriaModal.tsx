import React, { useState, useEffect } from 'react';
import { Convocatoria, User } from '../types';
import { Button } from './ui/Button';
import { generateCoverLetter, analyzeMatch } from '../services/geminiService';
import { X, Briefcase, MapPin, DollarSign, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';

interface ConvocatoriaModalProps {
  item: Convocatoria | null;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
}

export const ConvocatoriaModal: React.FC<ConvocatoriaModalProps> = ({ item, isOpen, onClose, currentUser }) => {
  const [generatedLetter, setGeneratedLetter] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'ai-assist'>('details');
  const [aiAnalysis, setAiAnalysis] = useState<{score: number, advice: string} | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (isOpen && item) {
      setGeneratedLetter('');
      setAiAnalysis(null);
      setActiveTab('details');
      
      // Auto analyze when opening
      setIsAnalyzing(true);
      analyzeMatch(item).then(res => {
          setAiAnalysis(res);
      }).catch(err => console.error(err)).finally(() => setIsAnalyzing(false));
    }
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const letter = await generateCoverLetter(item, currentUser.name);
      setGeneratedLetter(letter);
    } catch (error) {
      alert("Error generating letter. Please check your API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{item.title}</h2>
            <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
                <Briefcase className="w-4 h-4" />
                {item.organization}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 px-6">
            <button 
                onClick={() => setActiveTab('details')}
                className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'details' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
                Detalles
            </button>
            <button 
                onClick={() => setActiveTab('ai-assist')}
                className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'ai-assist' ? 'border-purple-500 text-purple-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
                <Sparkles className="w-4 h-4" />
                Asistente IA
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
            {activeTab === 'details' ? (
                <div className="space-y-6">
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full">
                            <MapPin className="w-4 h-4" /> {item.location}
                        </span>
                        {item.salary && (
                            <span className="flex items-center gap-1.5 bg-green-50 px-3 py-1 rounded-full text-green-700 border border-green-100">
                                <DollarSign className="w-4 h-4" /> {item.salary}
                            </span>
                        )}
                         <span className="flex items-center gap-1.5 bg-orange-50 px-3 py-1 rounded-full text-orange-700 border border-orange-100">
                            <Calendar className="w-4 h-4" /> Límite: {item.deadline}
                        </span>
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Descripción</h3>
                        <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-900 mb-2">Requisitos</h3>
                        <ul className="space-y-2">
                            {item.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-slate-600">
                                    <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                                    <span>{req}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                        {item.tags.map(tag => (
                            <span key={tag} className="text-xs font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="space-y-6 h-full flex flex-col">
                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                        <h4 className="font-semibold text-purple-900 flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4" />
                            Análisis de Candidatura
                        </h4>
                        {isAnalyzing ? (
                             <div className="flex items-center gap-2 text-purple-700 text-sm animate-pulse">
                                Analizando compatibilidad...
                             </div>
                        ) : aiAnalysis ? (
                            <div>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="text-sm font-medium text-purple-800">Score de Compatibilidad:</div>
                                    <div className="h-2 w-32 bg-purple-200 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-purple-600 rounded-full" 
                                            style={{ width: `${aiAnalysis.score}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-purple-700">{aiAnalysis.score}/100</span>
                                </div>
                                <p className="text-sm text-purple-800 italic">"{aiAnalysis.advice}"</p>
                            </div>
                        ) : (
                            <p className="text-sm text-purple-800">No se pudo realizar el análisis.</p>
                        )}
                    </div>

                    <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-slate-900">Generador de Carta de Presentación</h3>
                            <Button 
                                onClick={handleGenerate} 
                                isLoading={isGenerating}
                                variant="primary"
                                className="bg-purple-600 hover:bg-purple-700 focus:ring-purple-500"
                            >
                                <Sparkles className="w-4 h-4 mr-2" />
                                {generatedLetter ? 'Regenerar' : 'Redactar Propuesta'}
                            </Button>
                        </div>
                        
                        <div className="flex-1 relative">
                            <textarea
                                className="w-full h-full min-h-[300px] p-4 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none font-sans text-sm leading-relaxed text-slate-700"
                                value={generatedLetter}
                                onChange={(e) => setGeneratedLetter(e.target.value)}
                                placeholder="La IA generará una carta de presentación profesional aquí basada en los detalles de la convocatoria y tu perfil..."
                            />
                            {!generatedLetter && !isGenerating && (
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                                    <div className="text-center">
                                        <Briefcase className="w-12 h-12 mx-auto text-slate-400 mb-2" />
                                        <p className="text-slate-500 text-sm">Presiona "Redactar Propuesta" para comenzar</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>Cancelar</Button>
            {activeTab === 'details' && (
                <Button onClick={() => setActiveTab('ai-assist')} className="bg-primary-600 hover:bg-primary-700">
                    Aplicar Ahora
                </Button>
            )}
            {activeTab === 'ai-assist' && (
                <Button onClick={() => alert("Application Sent! (Simulation)")} className="bg-green-600 hover:bg-green-700 focus:ring-green-500">
                    Enviar Postulación
                </Button>
            )}
        </div>
      </div>
    </div>
  );
};