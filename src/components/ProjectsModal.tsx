import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, FileText, Calendar } from 'lucide-react';
import { getAllProjects, deleteProject } from '../services/storageService';
import { EbookProject } from '../types';

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadProject: (project: EbookProject) => void;
}

const ProjectsModal: React.FC<ProjectsModalProps> = ({ isOpen, onClose, onLoadProject }) => {
  const [projects, setProjects] = useState<EbookProject[]>([]);

  useEffect(() => {
    if (isOpen) {
      setProjects(getAllProjects());
    }
  }, [isOpen]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Yakin ingin menghapus proyek ini?')) {
      deleteProject(id);
      setProjects(getAllProjects());
    }
  };

  const handleLoad = (project: EbookProject) => {
    onLoadProject(project);
    onClose();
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
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl bg-white rounded-xl shadow-2xl z-50 flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Proyek Saya</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {projects.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Belum ada proyek tersimpan</p>
                  <p className="text-sm mt-2">Mulai buat ebook dan simpan proyek Anda</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => handleLoad(project)}
                      className="p-4 border-2 border-gray-200 rounded-xl hover:border-purple-400 cursor-pointer transition-all group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className="w-12 h-16 rounded-lg shadow-md"
                          style={{ backgroundColor: project.coverColor }}
                        />
                        <button
                          onClick={(e) => handleDelete(project.id, e)}
                          className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-50 text-red-500 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h3 className="font-bold text-gray-800 mb-1 truncate">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">oleh {project.author}</p>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                        {project.description || 'Tidak ada deskripsi'}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(project.updatedAt).toLocaleDateString('id-ID')}
                        </div>
                        <span>{project.chapters.length} bab</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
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

export default ProjectsModal;
