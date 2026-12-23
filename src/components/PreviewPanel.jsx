import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, Code2, Share2, Copy, Check, Download } from 'lucide-react';

export default function PreviewPanel({
  formData,
  readmeOutput,
  caseStudyOutput,
}) {
  const [activeTab, setActiveTab] = useState('readme');
  const [copied, setCopied] = useState(false);

  const activeText = activeTab === 'casestudy' ? caseStudyOutput : readmeOutput;
  const wordCount = activeText.trim() ? activeText.trim().split(/\s+/).length : 0;
  const lineCount = activeText.split('\n').length;

  const renderedMarkdown = (formData.images || []).reduce((md, img) => {
    if (img.url.startsWith('./assets/') && img.previewUrl) {
      return md.replaceAll(`(${img.url})`, `(${img.previewUrl})`);
    }
    return md;
  }, readmeOutput);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([readmeOutput], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-2xl bg-white/95 dark:bg-zinc-900/65 border border-zinc-200/80 dark:border-zinc-800/80 flex flex-col lg:sticky lg:top-22 overflow-hidden shadow-lg shadow-zinc-200/60 dark:shadow-black/30 backdrop-blur transition-colors">
      {/* Window Chrome Bar */}
      <div className="px-4 py-2.5 border-b border-zinc-100 dark:border-zinc-800/70 bg-zinc-50/90 dark:bg-zinc-950/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 dark:bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70" />
        </div>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {activeTab === 'casestudy' ? 'case-study.md' : 'README.md'}
        </span>
        <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
          {wordCount}w · {lineCount}l
        </span>
      </div>

      {/* Toolbar */}
      <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-900/90">
        <div className="inline-flex items-center gap-1 bg-zinc-100 dark:bg-zinc-950 p-1 rounded-xl border border-zinc-200/80 dark:border-zinc-800/90">
          <TabButton active={activeTab === 'readme'} onClick={() => setActiveTab('readme')}>
            <BookOpen className="w-3.5 h-3.5" />
            Preview
          </TabButton>
          <TabButton active={activeTab === 'markdown'} onClick={() => setActiveTab('markdown')}>
            <Code2 className="w-3.5 h-3.5" />
            Raw .md
          </TabButton>
          <TabButton active={activeTab === 'casestudy'} onClick={() => setActiveTab('casestudy')}>
            <Share2 className="w-3.5 h-3.5" />
            Case Study
          </TabButton>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:border-zinc-700/80 dark:text-zinc-100 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/25 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            README.md
          </button>
        </div>
      </div>

      {/* Output Content */}
      <div className="p-5 sm:p-6 overflow-auto max-h-[68vh] bg-white dark:bg-[#0c0c0f] transition-colors">
        {activeTab === 'readme' ? (
          <article className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-zinc-950 dark:[&_h1]:text-zinc-50 [&_h1]:mb-3 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-zinc-900 dark:[&_h2]:text-zinc-100 [&_h2]:mt-6 [&_h2]:mb-2.5 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-zinc-200 dark:[&_h2]:border-zinc-800/90 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:mb-3 [&_a]:text-indigo-600 dark:[&_a]:text-indigo-400 [&_a]:hover:underline [&_a]:underline-offset-4 [&_strong]:text-zinc-900 dark:[&_strong]:text-zinc-100 [&_code]:font-mono [&_code]:text-xs [&_code]:bg-zinc-100 dark:[&_code]:bg-zinc-900 [&_code]:border [&_code]:border-zinc-200 dark:[&_code]:border-zinc-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:text-indigo-700 dark:[&_code]:text-indigo-300 [&_pre]:bg-zinc-950 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-zinc-800 [&_pre]:my-3 [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0 [&_pre_code]:text-zinc-100 [&_hr]:border-zinc-200 dark:[&_hr]:border-zinc-800/80 [&_hr]:my-5 [&_img]:inline-block [&_img]:mr-2 [&_img]:mb-1 [&_img]:rounded-lg [&_img]:max-w-full">
            <ReactMarkdown>{renderedMarkdown}</ReactMarkdown>
          </article>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/90">
            {activeText}
          </pre>
        )}
      </div>

      {/* Status Bar */}
      <div className="border-t border-zinc-200/80 dark:border-zinc-800/80 px-4 py-2 bg-zinc-50/90 dark:bg-zinc-900/70 flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>
          {activeTab === 'casestudy'
            ? 'LinkedIn / Portfolio post'
            : activeTab === 'markdown'
            ? 'Markdown source'
            : 'GitHub rendered view'}
        </span>
        <span>
          {wordCount} words · {lineCount} lines
        </span>
      </div>
    </section>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
        active
          ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
          : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
      }`}
    >
      {children}
    </button>
  );
}