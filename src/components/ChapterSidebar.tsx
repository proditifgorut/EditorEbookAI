import React from 'react';
import { Plus, Trash2, GripVertical, FileText } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';
import { Chapter } from '../types';

interface ChapterSidebarProps {
  chapters: Chapter[];
  activeChapterId: string | null;
  onChapterSelect: (id: string) => void;
  onChapterAdd: () => void;
  onChapterDelete: (id: string) => void;
  onChaptersReorder: (chapters: Chapter[]) => void;
}

const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  chapters,
  activeChapterId,
  onChapterSelect,
  onChapterAdd,
  onChapterDelete,
  onChaptersReorder
}) => {
  const sortedChapters = [...chapters].sort((a, b) => a.order - b.order);

  return (
    <aside className="w-full md:w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Daftar Bab</h2>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onChapterAdd}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Bab
        </motion.button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {sortedChapters.length === 0 ? (
          <div className="text-center text-gray-400 mt-8 p-4">
            <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Belum ada bab</p>
            <p className="text-xs mt-1">Klik tombol di atas untuk menambah bab</p>
          </div>
        ) : (
          <Reorder.Group axis="y" values={sortedChapters} onReorder={onChaptersReorder}>
            {sortedChapters.map((chapter) => (
              <Reorder.Item key={chapter.id} value={chapter}>
                <motion.div
                  layout
                  className={`mb-2 p-3 rounded-lg cursor-pointer transition-all group ${
                    activeChapterId === chapter.id
                      ? 'bg-purple-100 border-2 border-purple-500'
                      : 'bg-white border-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => onChapterSelect(chapter.id)}
                >
                  <div className="flex items-start gap-2">
                    <GripVertical className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-purple-600">
                          Bab {chapter.order}
                        </span>
                      </div>
                      <h3 className="font-medium text-sm text-gray-800 truncate">
                        {chapter.title || 'Tanpa Judul'}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {chapter.content ? `${chapter.content.substring(0, 50)}...` : 'Belum ada konten'}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onChapterDelete(chapter.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-red-50 rounded transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        )}
      </div>
    </aside>
  );
};

export default ChapterSidebar;
