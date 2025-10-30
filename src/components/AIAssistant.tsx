import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Loader2, 
  Wand2, 
  TrendingUp, 
  MoreHorizontal,
  FileText,
  Maximize2,
  X
} from 'lucide-react';
import {
  generateChapter,
  improveText,
  continueText,
  summarizeText,
  expandText
} from '../services/geminiService';

interface AIAssistantProps {
  selectedText: string;
  onInsertText: (text: string) => void;
  isVisible: boolean;
  onToggle: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({
  selectedText,
  onInsertText,
  isVisible,
  onToggle
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('informatif');

  const handleAIAction = async (action: string) => {
    if (!selectedText && action !== 'generate') {
      alert('Pilih teks terlebih dahulu!');
      return;
    }

    setIsLoading(true);
    setResult('');

    try {
      let generatedText = '';
      
      switch (action) {
        case 'improve':
          generatedText = await improveText(selectedText);
          break;
        case 'continue':
          generatedText = await continueText(selectedText);
          break;
        case 'summarize':
          generatedText = await summarizeText(selectedText);
          break;
        case 'expand':
          generatedText = await expandText(selectedText);
          break;
        case 'generate':
          if (!topic) {
            alert('Masukkan topik terlebih dahulu!');
            setIsLoading(false);
            return;
          }
          generatedText = await generateChapter(topic, style);
          break;
      }

      setResult(generatedText);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Terjadi kesalahan');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInsert = () => {
    if (result) {
      onInsertText(result);
      setResult('');
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        className="fixed bottom-6 right-6 md:hidden p-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-lg z-40"
      >
        {isVisible ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
      </motion.button>

      <AnimatePresence>
        {isVisible && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed md:relative right-0 top-0 w-full md:w-80 bg-gradient-to-br from-purple-50 to-indigo-50 border-l border-purple-200 flex flex-col h-screen md:h-full z-30 shadow-xl md:shadow-none"
          >
            <div className="p-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="text-lg font-bold">AI Assistant</h2>
                </div>
                <button onClick={onToggle} className="md:hidden p-1 hover:bg-white/20 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-purple-100">Didukung oleh Gemini AI</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-purple-600" />
                  Buat Konten Baru
                </h3>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Topik atau judul bab"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="informatif">Informatif</option>
                  <option value="naratif">Naratif</option>
                  <option value="persuasif">Persuasif</option>
                  <option value="deskriptif">Deskriptif</option>
                </select>
                <button
                  onClick={() => handleAIAction('generate')}
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 text-sm font-medium"
                >
                  {isLoading ? 'Menghasilkan...' : 'Generate Konten'}
                </button>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-3">Tingkatkan Teks</h3>
                <p className="text-xs text-gray-500 mb-3">
                  {selectedText ? `${selectedText.substring(0, 50)}...` : 'Pilih teks untuk diproses'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAIAction('improve')}
                    disabled={isLoading || !selectedText}
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 text-sm"
                  >
                    <TrendingUp className="w-3 h-3" />
                    Perbaiki
                  </button>
                  <button
                    onClick={() => handleAIAction('continue')}
                    disabled={isLoading || !selectedText}
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 text-sm"
                  >
                    <MoreHorizontal className="w-3 h-3" />
                    Lanjutkan
                  </button>
                  <button
                    onClick={() => handleAIAction('summarize')}
                    disabled={isLoading || !selectedText}
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 text-sm"
                  >
                    <FileText className="w-3 h-3" />
                    Ringkas
                  </button>
                  <button
                    onClick={() => handleAIAction('expand')}
                    disabled={isLoading || !selectedText}
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 text-sm"
                  >
                    <Maximize2 className="w-3 h-3" />
                    Kembangkan
                  </button>
                </div>
              </div>

              {isLoading && (
                <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">AI sedang bekerja...</p>
                </div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg p-4 shadow-sm"
                >
                  <h3 className="font-semibold text-gray-800 mb-2">Hasil AI</h3>
                  <div className="bg-gray-50 rounded p-3 mb-3 max-h-60 overflow-y-auto">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{result}</p>
                  </div>
                  <button
                    onClick={handleInsert}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                  >
                    Masukkan ke Editor
                  </button>
                </motion.div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
