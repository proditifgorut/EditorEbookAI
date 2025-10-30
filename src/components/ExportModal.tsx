import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Code, Download } from 'lucide-react';
import { exportToPDF, exportToHTML, exportToMarkdown } from '../services/exportService';
import { EbookProject } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: EbookProject;
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, project }) => {
  const handleExport = (format: 'pdf' | 'html' | 'markdown') => {
    try {
      switch (format) {
        case 'pdf':
          exportToPDF(project);
          break;
        case 'html':
          exportToHTML(project);
          break;
        case 'markdown':
          exportToMarkdown(project);
          break;
      }
      alert(`Ebook berhasil diekspor ke format ${format.toUpperCase()}!`);
    } catch (error) {
      alert('Terjadi kesalahan saat mengekspor ebook');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-white rounded-xl shadow-2xl z-50"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Ekspor Ebook</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Pilih format untuk mengekspor ebook Anda
              </p>
            </div>

            <div className="p-6 space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('pdf')}
                className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200 rounded-xl hover:border-red-400 transition-all group"
              >
                <div className="p-3 bg-red-500 rounded-lg group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-800">PDF Document</h3>
                  <p className="text-sm text-gray-600">Format standar untuk distribusi</p>
                </div>
                <Download className="w-5 h-5 text-red-600" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('html')}
                className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl hover:border-blue-400 transition-all group"
              >
                <div className="p-3 bg-blue-500 rounded-lg group-hover:scale-110 transition-transform">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-800">HTML Page</h3>
                  <p className="text-sm text-gray-600">Format web yang bisa diedit</p>
                </div>
                <Download className="w-5 h-5 text-blue-600" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('markdown')}
                className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-xl hover:border-green-400 transition-all group"
              >
                <div className="p-3 bg-green-500 rounded-lg group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-800">Markdown</h3>
                  <p className="text-sm text-gray-600">Format teks plain untuk editor</p>
                </div>
                <Download className="w-5 h-5 text-green-600" />
              </motion.button>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={onClose}
                className="w-full px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExportModal;
