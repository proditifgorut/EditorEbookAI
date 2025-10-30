import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import Header from './components/Header';
import ChapterSidebar from './components/ChapterSidebar';
import Editor from './components/Editor';
import AIAssistant from './components/AIAssistant';
import SettingsModal from './components/SettingsModal';
import ExportModal from './components/ExportModal';
import ProjectsModal from './components/ProjectsModal';
import { Chapter, EbookProject } from './types';
import { saveProject } from './services/storageService';
import { initializeGemini } from './services/geminiService';

function App() {
  const [project, setProject] = useState<EbookProject>({
    id: Date.now().toString(),
    title: 'Ebook Tanpa Judul',
    author: 'Anonim',
    description: '',
    coverColor: '#8B5CF6',
    chapters: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isAIVisible, setIsAIVisible] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    initializeGemini();
  }, []);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().trim()) {
        setSelectedText(selection.toString());
      }
    };

    document.addEventListener('selectionchange', handleSelection);
    return () => document.removeEventListener('selectionchange', handleSelection);
  }, []);

  const handleAddChapter = () => {
    const newChapter: Chapter = {
      id: Date.now().toString(),
      title: `Bab ${project.chapters.length + 1}`,
      content: '',
      order: project.chapters.length + 1
    };

    const updatedProject = {
      ...project,
      chapters: [...project.chapters, newChapter],
      updatedAt: new Date().toISOString()
    };

    setProject(updatedProject);
    setActiveChapterId(newChapter.id);
  };

  const handleDeleteChapter = (id: string) => {
    if (!confirm('Yakin ingin menghapus bab ini?')) return;

    const updatedChapters = project.chapters
      .filter(ch => ch.id !== id)
      .map((ch, index) => ({ ...ch, order: index + 1 }));

    setProject({
      ...project,
      chapters: updatedChapters,
      updatedAt: new Date().toISOString()
    });

    if (activeChapterId === id) {
      setActiveChapterId(updatedChapters[0]?.id || null);
    }
  };

  const handleChapterUpdate = (updatedChapter: Chapter) => {
    const updatedChapters = project.chapters.map(ch =>
      ch.id === updatedChapter.id ? updatedChapter : ch
    );

    setProject({
      ...project,
      chapters: updatedChapters,
      updatedAt: new Date().toISOString()
    });
  };

  const handleChaptersReorder = (reorderedChapters: Chapter[]) => {
    const updated = reorderedChapters.map((ch, index) => ({
      ...ch,
      order: index + 1
    }));

    setProject({
      ...project,
      chapters: updated,
      updatedAt: new Date().toISOString()
    });
  };

  const handleSave = () => {
    setIsSaving(true);
    saveProject(project);
    setTimeout(() => {
      setIsSaving(false);
      alert('Proyek berhasil disimpan!');
    }, 500);
  };

  const handleLoadProject = (loadedProject: EbookProject) => {
    setProject(loadedProject);
    setActiveChapterId(loadedProject.chapters[0]?.id || null);
  };

  const handleProjectInfoUpdate = (info: any) => {
    setProject({
      ...project,
      ...info,
      updatedAt: new Date().toISOString()
    });
  };

  const handleInsertAIText = (text: string) => {
    const activeChapter = project.chapters.find(ch => ch.id === activeChapterId);
    if (activeChapter) {
      const updatedChapter = {
        ...activeChapter,
        content: activeChapter.content + (activeChapter.content ? '\n\n' : '') + text
      };
      handleChapterUpdate(updatedChapter);
    }
  };

  const activeChapter = project.chapters.find(ch => ch.id === activeChapterId) || null;

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header
        projectTitle={project.title}
        onSave={handleSave}
        onLoad={() => setIsProjectsOpen(true)}
        onExport={() => setIsExportOpen(true)}
        onSettings={() => setIsSettingsOpen(true)}
        isSaving={isSaving}
      />

      <div className="flex-1 flex overflow-hidden">
        <ChapterSidebar
          chapters={project.chapters}
          activeChapterId={activeChapterId}
          onChapterSelect={setActiveChapterId}
          onChapterAdd={handleAddChapter}
          onChapterDelete={handleDeleteChapter}
          onChaptersReorder={handleChaptersReorder}
        />

        <Editor
          chapter={activeChapter}
          onChapterUpdate={handleChapterUpdate}
        />

        <AIAssistant
          selectedText={selectedText}
          onInsertText={handleInsertAIText}
          isVisible={isAIVisible}
          onToggle={() => setIsAIVisible(!isAIVisible)}
        />
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        projectInfo={{
          title: project.title,
          author: project.author,
          description: project.description,
          coverColor: project.coverColor
        }}
        onProjectInfoUpdate={handleProjectInfoUpdate}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        project={project}
      />

      <ProjectsModal
        isOpen={isProjectsOpen}
        onClose={() => setIsProjectsOpen(false)}
        onLoadProject={handleLoadProject}
      />

      {!isSettingsOpen && project.chapters.length === 0 && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm pointer-events-none z-10">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center pointer-events-auto">
            <Sparkles className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Selamat Datang di Editor Ebook AI!
            </h2>
            <p className="text-gray-600 mb-6">
              Mulai dengan menambahkan bab pertama atau atur proyek Anda di pengaturan
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleAddChapter}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all font-medium"
              >
                Tambah Bab
              </button>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Pengaturan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
