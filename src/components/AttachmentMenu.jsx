import { useState, useRef, useEffect } from "react";
import { FiPlus, FiImage, FiFile, FiX } from "react-icons/fi";

/**
 * Popover attachment menu triggered by the (+) button.
 * Supports image generation trigger and file upload placeholder.
 */
export function AttachmentMenu({
  onGenerateImage,
  onFileSelect,
  inputValue,
  disabled,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close on outside click.
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  const handleGenerate = () => {
    if (inputValue.trim()) {
      onGenerateImage(inputValue);
      setIsOpen(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onFileSelect) {
      onFileSelect(file);
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        disabled={disabled}
        className="p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-all disabled:opacity-40"
      >
        {isOpen ? <FiX className="w-5 h-5" /> : <FiPlus className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-56 glass-strong rounded-xl p-2 shadow-xl z-50 animate-fade-in border border-[var(--border)]">
          <button
            onClick={handleGenerate}
            disabled={!inputValue.trim()}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-[var(--text-primary)] hover:bg-white/5 transition-colors disabled:opacity-40 text-left"
          >
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
              <FiImage className="w-4 h-4" />
            </div>
            Generate Image
          </button>

          <label className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-[var(--text-primary)] hover:bg-white/5 transition-colors cursor-pointer text-left">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <FiFile className="w-4 h-4" />
            </div>
            Attach File
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/*,.pdf,.txt,.doc,.docx"
            />
          </label>
        </div>
      )}
    </div>
  );
}