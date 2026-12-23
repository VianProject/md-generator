import { useState, useEffect, useMemo } from 'react';
import { PenLine, Eye } from 'lucide-react';
import Header from './components/Header';
import FormPanel from './components/FormPanel';
import PreviewPanel from './components/PreviewPanel';
import PatchNotesModal from './components/PatchNotesModal';
import {
  APP_VERSION,
  EMPTY_DATA,
  EXAMPLE_DATA,
  generateReadme,
  generateCaseStudy,
} from './utils/templates';

const STORAGE_KEY = 'readme-gen-draft-v1';
const THEME_KEY = 'readme-studio-theme';

export default function App() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...EMPTY_DATA, ...JSON.parse(saved) } : EXAMPLE_DATA;
    } catch {
      return EXAMPLE_DATA;
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [mobileView, setMobileView] = useState('form');
  const [savedAt, setSavedAt] = useState('');
  const [showPatchNotes, setShowPatchNotes] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      const now = new Date();
      setSavedAt(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    } catch {
      // Skip saving if uploaded image exceeds localStorage quota
    }
  }, [formData]);

  const readmeOutput = useMemo(() => generateReadme(formData), [formData]);
  const caseStudyOutput = useMemo(() => generateCaseStudy(formData), [formData]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddImage = (image) => {
    setFormData((prev) => ({
      ...prev,
      images: [...(prev.images || []), image],
    }));
  };

  const handleMoveImage = (id, newPosition) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).map((img) =>
        img.id === id ? { ...img, position: newPosition } : img
      ),
    }));
  };

  const handleRemoveImage = (id) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((img) => img.id !== id),
    }));
  };

  return (
    <div className="min-h-screen studio-grid bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 flex flex-col transition-colors duration-200">
      {/* Subtle adaptive ambient glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-500/8 via-violet-500/4 to-transparent dark:from-indigo-500/12 dark:via-violet-500/5" />

      <Header
        savedAt={savedAt}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenPatchNotes={() => setShowPatchNotes(true)}
        onLoadExample={() => setFormData(EXAMPLE_DATA)}
        onReset={() => setFormData(EMPTY_DATA)}
      />

      {/* Mobile Switcher */}
      <div className="lg:hidden sticky top-16 z-20 px-4 pt-3 pb-2 bg-white/90 dark:bg-[#09090b]/90 backdrop-blur border-b border-zinc-200/80 dark:border-zinc-800/60">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setMobileView('form')}
            className={`flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition cursor-pointer ${
              mobileView === 'form'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <PenLine className="w-3.5 h-3.5" />
            Edit Form
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition cursor-pointer ${
              mobileView === 'preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <main className="relative flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className={mobileView === 'form' ? 'block' : 'hidden lg:block'}>
          <FormPanel
            formData={formData}
            onChange={handleChange}
            onAddImage={handleAddImage}
            onMoveImage={handleMoveImage}
            onRemoveImage={handleRemoveImage}
          />
        </div>
        <div className={mobileView === 'preview' ? 'block' : 'hidden lg:block'}>
          <PreviewPanel
            formData={formData}
            readmeOutput={readmeOutput}
            caseStudyOutput={caseStudyOutput}
          />
        </div>
      </main>

      {/* Bottom Version Footer */}
      <footer className="relative border-t border-zinc-200/80 dark:border-zinc-800/70 bg-white/80 dark:bg-[#09090b]/80 backdrop-blur py-4 px-4 sm:px-6 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>
            README Studio · 100% client-side docs generator for developers
          </span>
          <button
            type="button"
            onClick={() => setShowPatchNotes(true)}
            className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-indigo-600 hover:border-indigo-300 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-indigo-300 dark:hover:border-indigo-500/40 transition cursor-pointer"
          >
            {APP_VERSION} · View Patch Notes
          </button>
        </div>
      </footer>

      <PatchNotesModal
        isOpen={showPatchNotes}
        onClose={() => setShowPatchNotes(false)}
      />
    </div>
  );
}