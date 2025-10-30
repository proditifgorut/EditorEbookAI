import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Chapter } from '../types';

interface EditorProps {
  chapter: Chapter | null;
  onChapterUpdate: (chapter: Chapter) => void;
}

const Editor: React.FC<EditorProps> = ({ chapter, onChapterUpdate }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (chapter) {
      setTitle(chapter.title);
      setContent(chapter.content);
    }
  }, [chapter]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (chapter) {
      onChapterUpdate({ ...chapter, title: newTitle });
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    if (chapter) {
      onChapterUpdate({ ...chapter, content: newContent });
    }
  };

  if (!chapter) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center text-gray-400">
          <p className="text-lg">Pilih bab untuk mulai menulis</p>
          <p className="text-sm mt-2">atau tambah bab baru dari sidebar</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-white"
    >
      <div className="p-4 md:p-6 border-b border-gray-200">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Judul Bab"
          className="w-full text-2xl md:text-3xl font-bold text-gray-800 outline-none placeholder-gray-300"
        />
        <p className="text-sm text-gray-500 mt-2">Bab {chapter.order}</p>
      </div>

      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <textarea
          value={content}
          onChange={handleContentChange}
          placeholder="Mulai menulis konten bab Anda di sini... Atau gunakan AI Assistant untuk membantu Anda!"
          className="w-full h-full min-h-[400px] text-base md:text-lg text-gray-700 leading-relaxed outline-none resize-none placeholder-gray-300"
        />
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Karakter: {content.length}</span>
          <span>Kata: {content.trim() ? content.trim().split(/\s+/).length : 0}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Editor;
