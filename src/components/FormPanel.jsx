import { useState, useRef } from 'react';
import {
  Plus,
  X,
  Layers,
  BookMarked,
  Terminal,
  Upload,
  Link2,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react';
import { TECH_SUGGESTIONS, STORY_SLOTS } from '../utils/templates';

export default function FormPanel({
  formData,
  onChange,
  onAddImage,
  onMoveImage,
  onRemoveImage,
}) {
  const [techInput, setTechInput] = useState('');

  const [showAddMenu, setShowAddMenu] = useState(false);
  const [inputMode, setInputMode] = useState('upload');
  const [imgUrl, setImgUrl] = useState('');
  const [imgAlt, setImgAlt] = useState('');
  const [imgPosition, setImgPosition] = useState('solution');
  const [uploadedPreview, setUploadedPreview] = useState('');
  const [uploadedFilename, setUploadedFilename] = useState('');
  const fileInputRef = useRef(null);

  const [draggingId, setDraggingId] = useState(null);
  const [dropTargetKey, setDropTargetKey] = useState(null);

  const images = formData.images || [];
  const slotKeys = STORY_SLOTS.map((s) => s.key);

  const addTech = (tech) => {
    const clean = tech.trim();
    if (!clean || formData.techStack.includes(clean)) return;
    onChange('techStack', [...formData.techStack, clean]);
    setTechInput('');
  };

  const removeTech = (tech) => {
    onChange(
      'techStack',
      formData.techStack.filter((item) => item !== tech)
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFilename(file.name);
    const reader = new FileReader();
    reader.onload = () => setUploadedPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleInsertImage = (e) => {
    e.preventDefault();
    if (inputMode === 'url') {
      if (!imgUrl.trim()) return;
      onAddImage({
        id: crypto.randomUUID(),
        url: imgUrl.trim(),
        previewUrl: imgUrl.trim(),
        alt: imgAlt.trim() || 'Screenshot',
        position: imgPosition,
      });
    } else {
      if (!uploadedPreview) return;
      const safeName = (uploadedFilename || 'screenshot.png').replace(/\s+/g, '-');
      onAddImage({
        id: crypto.randomUUID(),
        url: `./assets/${safeName}`,
        previewUrl: uploadedPreview,
        alt: imgAlt.trim() || safeName.replace(/\.[^.]+$/, ''),
        position: imgPosition,
      });
    }

    setImgUrl('');
    setImgAlt('');
    setUploadedPreview('');
    setUploadedFilename('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowAddMenu(false);
  };

  const stepImagePosition = (img, direction) => {
    const idx = slotKeys.indexOf(img.position);
    const nextIdx = idx + direction;
    if (nextIdx < 0 || nextIdx >= slotKeys.length) return;
    onMoveImage(img.id, slotKeys[nextIdx]);
  };

  const renderDropZone = (targetKey, label) => {
    const isActive = dropTargetKey === targetKey;
    return (
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDropTargetKey(targetKey);
        }}
        onDragLeave={() => {
          if (dropTargetKey === targetKey) setDropTargetKey(null);
        }}
        onDrop={(e) => {
          e.preventDefault();
          if (draggingId) onMoveImage(draggingId, targetKey);
          setDraggingId(null);
          setDropTargetKey(null);
        }}
        className={`transition-all rounded-lg ${
          draggingId
            ? isActive
              ? 'h-9 border-2 border-dashed border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/15 dark:text-indigo-300 flex items-center justify-center text-[11px] font-medium'
              : 'h-6 border border-dashed border-zinc-300 bg-zinc-100/80 text-zinc-500 dark:border-zinc-700/80 dark:bg-zinc-950/60 dark:text-zinc-500 flex items-center justify-center text-[10px]'
            : 'h-0 overflow-hidden'
        }`}
      >
        {draggingId ? `Drop image above "${label}"` : null}
      </div>
    );
  };

  const renderImageCard = (img) => {
    const idx = slotKeys.indexOf(img.position);
    return (
      <div
        key={img.id}
        draggable
        onDragStart={() => setDraggingId(img.id)}
        onDragEnd={() => {
          setDraggingId(null);
          setDropTargetKey(null);
        }}
        className={`flex items-center gap-3 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border transition ${
          draggingId === img.id
            ? 'border-indigo-500 opacity-60 ring-2 ring-indigo-500/30'
            : 'border-zinc-200 hover:border-indigo-400/70 dark:border-zinc-800 dark:hover:border-indigo-500/50'
        }`}
      >
        <div
          title="Drag to reorder"
          className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 cursor-grab active:cursor-grabbing shrink-0"
        >
          <GripVertical className="w-4 h-4" />
        </div>

        <img
          src={img.previewUrl}
          alt={img.alt}
          className="h-12 w-16 rounded-lg object-cover bg-zinc-200 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0"
        />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
            {img.alt}
          </p>
          <p className="text-[11px] font-mono text-zinc-500 truncate">{img.url}</p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={idx <= 0}
            onClick={() => stepImagePosition(img, -1)}
            title="Move up"
            className="p-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-800 dark:text-zinc-300 disabled:opacity-30 cursor-pointer transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={idx >= slotKeys.length - 1}
            onClick={() => stepImagePosition(img, 1)}
            title="Move down"
            className="p-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-800 dark:text-zinc-300 disabled:opacity-30 cursor-pointer transition"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onRemoveImage(img.id)}
            title="Remove image"
            className="p-1.5 rounded-lg bg-white hover:bg-red-50 border border-red-200 text-red-500 dark:bg-zinc-900 dark:hover:bg-red-500/15 dark:border-red-500/30 dark:text-red-400 cursor-pointer transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  const storyFields = [
    {
      key: 'problem',
      label: 'The Problem',
      placeholder: 'What real-world issue does this project solve?',
      rows: 3,
    },
    {
      key: 'solution',
      label: 'The Solution',
      placeholder: 'How did you design and build the solution?',
      rows: 3,
    },
    {
      key: 'features',
      label: 'Key Features',
      hint: 'One per line',
      placeholder: `Offline support with SQLite\nDark & light mode UI\nCloud sync with Google OAuth`,
      rows: 4,
    },
    {
      key: 'keyChallenge',
      label: 'Hardest Bug / Technical Challenge',
      placeholder: 'Explain one tough technical problem and how you fixed it...',
      rows: 3,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Section 01 */}
      <SectionCard
        step="01"
        title="Project Details"
        subtitle="Core metadata, links, and badges"
        icon={Layers}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <InputField
            label="Project Name"
            placeholder="e.g., Koviy"
            value={formData.projectName}
            onChange={(v) => onChange('projectName', v)}
          />
          <InputField
            label="Author / Your Name"
            placeholder="e.g., Your Name"
            value={formData.authorName}
            onChange={(v) => onChange('authorName', v)}
          />
        </div>

        <InputField
          label="One-Sentence Tagline (English)"
          placeholder="A local-first personal finance tracker built for Android."
          value={formData.tagline}
          onChange={(v) => onChange('tagline', v)}
        />

        <div className="grid grid-cols-2 gap-3.5">
          <SelectField
            label="Status"
            value={formData.status}
            onChange={(v) => onChange('status', v)}
            options={['Live', 'Open Source', 'WIP']}
          />
          <SelectField
            label="License"
            value={formData.license}
            onChange={(v) => onChange('license', v)}
            options={['MIT', 'Apache 2.0', 'GPLv3', 'None']}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <InputField
            label="GitHub Repo URL"
            placeholder="https://github.com/..."
            value={formData.githubUrl}
            onChange={(v) => onChange('githubUrl', v)}
          />
          <InputField
            label="Live Demo / Release URL"
            placeholder="https://..."
            value={formData.demoUrl}
            onChange={(v) => onChange('demoUrl', v)}
          />
        </div>

        <InputField
          label="Banner / Hero Image URL"
          hint="Optional"
          placeholder="https://raw.githubusercontent.com/.../preview.png"
          value={formData.screenshotUrl}
          onChange={(v) => onChange('screenshotUrl', v)}
        />
      </SectionCard>

      {/* Section 02 */}
      <SectionCard
        step="02"
        title="Story & Engineering Highlights"
        subtitle="Click + to insert photos & drag them above any field"
        icon={BookMarked}
        action={
          <button
            type="button"
            onClick={() => setShowAddMenu((prev) => !prev)}
            title="Add photo inside Section 02"
            className={`inline-flex items-center justify-center h-8 w-8 rounded-lg border transition cursor-pointer ${
              showAddMenu
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-700 hover:border-indigo-400 dark:bg-zinc-950 dark:border-zinc-700/90 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:border-indigo-500/60'
            }`}
          >
            {showAddMenu ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        }
      >
        {showAddMenu && (
          <form
            onSubmit={handleInsertImage}
            className="rounded-xl border border-indigo-200 bg-indigo-50/40 dark:border-indigo-500/30 dark:bg-zinc-950 p-3.5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Add Photo to README
              </div>
              <div className="inline-flex rounded-lg bg-white dark:bg-zinc-900 p-0.5 border border-zinc-200 dark:border-zinc-800 text-[11px]">
                <button
                  type="button"
                  onClick={() => setInputMode('upload')}
                  className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 cursor-pointer transition ${
                    inputMode === 'upload'
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white font-medium'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <Upload className="w-3 h-3" />
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('url')}
                  className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 cursor-pointer transition ${
                    inputMode === 'url'
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white font-medium'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <Link2 className="w-3 h-3" />
                  URL
                </button>
              </div>
            </div>

            {inputMode === 'upload' ? (
              <div className="space-y-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-xs text-zinc-600 dark:text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-zinc-200 file:bg-white file:text-zinc-700 hover:file:bg-zinc-50 dark:file:border-zinc-700 dark:file:bg-zinc-900 dark:file:text-zinc-200 dark:hover:file:bg-zinc-800 file:text-xs file:font-medium cursor-pointer"
                />
                <p className="text-[11px] text-zinc-500">
                  Markdown will use{' '}
                  <span className="font-mono text-zinc-700 dark:text-zinc-400">
                    ./assets/filename
                  </span>{' '}
                  to stay clean.
                </p>
              </div>
            ) : (
              <input
                type="url"
                value={imgUrl}
                onChange={(e) => setImgUrl(e.target.value)}
                placeholder="https://raw.githubusercontent.com/.../screenshot.png"
                className="w-full rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
              />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={imgAlt}
                onChange={(e) => setImgAlt(e.target.value)}
                placeholder="Caption / alt text (optional)"
                className="w-full rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
              />
              <select
                value={imgPosition}
                onChange={(e) => setImgPosition(e.target.value)}
                className="w-full rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 cursor-pointer"
              >
                {STORY_SLOTS.map((slot) => (
                  <option key={slot.key} value={slot.key} className="bg-white dark:bg-zinc-950">
                    {slot.key === 'afterStory'
                      ? 'Bottom of Section 02'
                      : `Above "${slot.label}"`}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddMenu(false)}
                className="px-3 py-1.5 text-xs rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/20 cursor-pointer"
              >
                Insert Photo
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {storyFields.map((field) => (
            <div key={field.key} className="space-y-2">
              {renderDropZone(field.key, field.label)}
              {images
                .filter((img) => img.position === field.key)
                .map(renderImageCard)}
              <TextAreaField
                label={field.label}
                hint={field.hint}
                placeholder={field.placeholder}
                value={formData[field.key]}
                onChange={(v) => onChange(field.key, v)}
                rows={field.rows}
              />
            </div>
          ))}

          {renderDropZone('afterStory', 'Bottom of Section 02')}
          {images
            .filter((img) => img.position === 'afterStory')
            .map(renderImageCard)}
        </div>
      </SectionCard>

      {/* Section 03 */}
      <SectionCard
        step="03"
        title="Tech Stack & Setup"
        subtitle="Tools used and local run commands"
        icon={Terminal}
      >
        <div>
          <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
            Tech Stack
          </label>
          <div className="flex gap-2 mb-2.5">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTech(techInput);
                }
              }}
              placeholder="Type a tool & press Enter..."
              className="flex-1 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
            />
            <button
              type="button"
              onClick={() => addTech(techInput)}
              className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1 shadow-sm shadow-indigo-500/20 transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>

          {formData.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {formData.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/25 text-xs font-medium"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() => removeTech(tech)}
                    className="text-indigo-400 hover:text-indigo-700 dark:hover:text-white transition cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {TECH_SUGGESTIONS.filter((t) => !formData.techStack.includes(t)).map(
              (tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => addTech(tech)}
                  className="px-2 py-1 rounded-md bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-900 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:border-zinc-800/80 dark:text-zinc-400 dark:hover:text-zinc-200 text-[11px] font-medium transition cursor-pointer"
                >
                  + {tech}
                </button>
              )
            )}
          </div>
        </div>

        <TextAreaField
          label="Getting Started Commands"
          placeholder={`git clone https://github.com/you/repo.git\nnpm install\nnpm run dev`}
          value={formData.gettingStarted}
          onChange={(v) => onChange('gettingStarted', v)}
          rows={4}
          mono
        />
      </SectionCard>
    </div>
  );
}

function SectionCard({ step, title, subtitle, icon: Icon, action, children }) {
  return (
    <section className="rounded-2xl bg-white/95 dark:bg-zinc-900/65 border border-zinc-200/80 dark:border-zinc-800/80 p-5 space-y-4 shadow-sm shadow-zinc-200/50 dark:shadow-black/20 backdrop-blur transition-colors">
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-zinc-100 dark:border-zinc-800/70">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 dark:bg-zinc-950 dark:border-zinc-800 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight truncate">
              {title}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5 truncate">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-500 border border-zinc-200/80 dark:border-zinc-800">
            {step}
          </span>
          {action}
        </div>
      </div>
      <div className="space-y-3.5">{children}</div>
    </section>
  );
}

function InputField({ label, hint, value, onChange, placeholder }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
        {hint && <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{hint}</span>}
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-white dark:bg-zinc-950">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({ label, hint, value, onChange, placeholder, rows = 3, mono = false }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
        {hint && <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{hint}</span>}
      </div>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:bg-white dark:focus:bg-zinc-950 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition resize-y leading-relaxed ${
          mono ? 'font-mono text-xs' : ''
        }`}
      />
    </div>
  );
}