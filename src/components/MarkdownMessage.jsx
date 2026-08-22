import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FiCopy, FiCheck } from "react-icons/fi";

/**
 * Watches the <html> element's class list to reactively switch
 * syntax highlighting themes between light and dark.
 */
function useDarkMode() {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

/**
 * Renders an AI message as Markdown with:
 * - GitHub-flavored Markdown (tables, strikethrough, etc.)
 * - Syntax-highlighted code blocks with a copy button.
 * - Responsive table wrappers.
 */
export function MarkdownMessage({ content }) {
  const isDark = useDarkMode();
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-xl font-bold mt-4 mb-2">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-lg font-bold mt-3 mb-2">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-base font-bold mt-2 mb-1">{children}</h3>
        ),
        p: ({ children }) => (
          <p className="mb-3 leading-relaxed last:mb-0">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal pl-5 mb-3 space-y-1">{children}</ol>
        ),
        li: ({ children }) => <li className="mb-0.5">{children}</li>,
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-500 hover:underline font-medium"
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-sky-500/40 pl-4 italic text-[var(--text-secondary)] my-3">
            {children}
          </blockquote>
        ),
        table: ({ children }) => (
          <div className="overflow-x-auto my-3 rounded-xl border border-[var(--border)]">
            <table className="w-full text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-black/5 dark:bg-white/5 text-left font-semibold">
            {children}
          </thead>
        ),
        th: ({ children }) => (
          <th className="px-4 py-2.5 border-b border-[var(--border)]">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-4 py-2.5 border-b border-[var(--border)] last:border-b-0">
            {children}
          </td>
        ),
        code({ node, inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");
          const language = match ? match[1] : "text";
          const codeString = String(children).replace(/\n$/, "");
          const blockId = Math.random().toString(36).slice(2, 8);

          if (!inline) {
            return (
              <div className="my-3 rounded-xl overflow-hidden border border-[var(--border)]">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 text-slate-300 text-xs">
                  <span className="font-mono uppercase tracking-wide">
                    {language}
                  </span>
                  <button
                    onClick={() => handleCopy(codeString, blockId)}
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    {copiedId === blockId ? (
                      <FiCheck className="w-3.5 h-3.5" />
                    ) : (
                      <FiCopy className="w-3.5 h-3.5" />
                    )}
                    {copiedId === blockId ? "Copied" : "Copy"}
                  </button>
                </div>
                <SyntaxHighlighter
                  language={language}
                  style={isDark ? oneDark : oneLight}
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    fontSize: "0.875rem",
                    background: isDark ? "#0f172a" : "#f8fafc",
                  }}
                  wrapLongLines
                >
                  {codeString}
                </SyntaxHighlighter>
              </div>
            );
          }

          return (
            <code
              className="px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-mono text-[var(--text-primary)]"
              {...props}
            >
              {children}
            </code>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}