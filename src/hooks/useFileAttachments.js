import { useState, useCallback } from "react";

export const useFileAttachments = () => {
  const [files, setFiles] = useState([]);

  const addFiles = useCallback((newFiles) => {
    const enriched = newFiles.map((file) => ({
      file,
      id: Math.random().toString(36).slice(2),
      url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
    }));
    setFiles((prev) => [...prev, ...enriched]);
  }, []);

  const removeFile = useCallback((id) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.url) URL.revokeObjectURL(target.url);
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const clearFiles = useCallback(() => {
    setFiles((prev) => {
      prev.forEach((f) => {
        if (f.url) URL.revokeObjectURL(f.url);
      });
      return [];
    });
  }, []);

  return { files, addFiles, removeFile, clearFiles };
};