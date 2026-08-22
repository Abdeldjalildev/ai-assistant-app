
import { useState, useRef } from "react";
import { Send, Plus, X, FileText, Image as ImageIcon } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export const ChatInput = ({ onSend, disabled }) => {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    const withPreview = selected.map((file) => ({
      file,
      id: Math.random().toString(36).slice(2),
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
    }));
    setFiles((prev) => [...prev, ...withPreview]);
    e.target.value = "";
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() && files.length === 0) return;
    if (disabled) return;

    onSend(text.trim(), files);
    setText("");
    setFiles([]);
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-[var(--border)] bg-[var(--background)] p-4">
      {/* File previews */}
      {files.length > 0 && (
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-thin">
          {files.map(({ id, file, preview }) => (
            <div
              key={id}
              className="relative flex-shrink-0 rounded-lg border border-[var(--border)] bg-[var(--accent)] p-2 pr-7 max-w-[140px]"
            >
              {preview ? (
                <img src={preview} alt="" className="h-16 w-full object-cover rounded-md" />
              ) : (
                <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs truncate">{file.name}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => removeFile(id)}
                className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
          title="Attach file"
        >
          <Plus className="h-5 w-5" />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.txt,.doc,.docx"
          className="hidden"
          onChange={handleFileSelect}
        />

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={t("chat.inputPlaceholder")}
          rows={1}
          className="flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--accent)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:ring-2 focus:ring-indigo-500/50 max-h-32"
        />

        <button
          type="submit"
          disabled={disabled || (!text.trim() && files.length === 0)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
};