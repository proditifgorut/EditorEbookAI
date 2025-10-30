import React from 'react';
import { Book, Settings, Download, Save, FolderOpen } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  projectTitle: string;
  onSave: () => void;
  onLoad: () => void;
  onExport: () => void;
  onSettings: () => void;
  isSaving?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  projectTitle, 
  onSave, 
  onLoad, 
  onExport, 
  onSettings,
  isSaving = false 
}) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Book className="w-8 h-8" />
          <div>
            <h1 className="text-xl font-bold">Editor Ebook AI</h1>
            <p className="text-xs text-purple-100">{projectTitle || 'Proyek Baru'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLoad}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <FolderOpen className="w-4 h-4" />
            <span className="hidden md:inline">Buka</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span className="hidden md:inline">{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Ekspor</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSettings}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Header;
