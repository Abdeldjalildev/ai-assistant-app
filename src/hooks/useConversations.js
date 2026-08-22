import { useState, useEffect, useCallback } from "react";
import { chatDB } from "../db/chatDB";

/**
 * Manages multiple chat threads in IndexedDB.
 * All state updates are optimistic and functional to avoid stale closures.
 */
export function useConversations() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Hydrate conversation list from IndexedDB once on mount.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const all = await chatDB.conversations
          .orderBy("updatedAt")
          .reverse()
          .toArray();

        if (!cancelled) {
          setConversations(all);
          // Default to the most recent thread if nothing is selected.
          setActiveId((current) => current || (all.length > 0 ? all[0].id : null));
          setIsReady(true);
        }
      } catch (err) {
        console.error("[useConversations] Failed to hydrate:", err);
        if (!cancelled) setIsReady(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  /** Create a new empty conversation and make it active. */
  const createConversation = useCallback(async (title = "New Chat") => {
    const conv = {
      title,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const id = await chatDB.conversations.add(conv);
    const withId = { ...conv, id };
    setConversations((prev) => [withId, ...prev]);
    setActiveId(id);
    return id;
  }, []);

  /** Delete a conversation by ID and switch active if necessary. */
  const deleteConversation = useCallback(
    async (id) => {
      await chatDB.conversations.delete(id);
      setActiveId((current) => {
        if (current !== id) return current;
        const remaining = conversations.filter((c) => c.id !== id);
        return remaining.length > 0 ? remaining[0].id : null;
      });
      setConversations((prev) => prev.filter((c) => c.id !== id));
    },
    [conversations]
  );

  /** Switch the active conversation. */
  const switchConversation = useCallback((id) => {
    setActiveId(id);
  }, []);

  /** Overwrite the message array for a specific conversation. */
  const updateMessages = useCallback(async (id, messages) => {
    const updatedAt = Date.now();
    await chatDB.conversations.update(id, { messages, updatedAt });
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, messages, updatedAt } : c))
    );
  }, []);

  /** Rename a conversation. */
  const updateTitle = useCallback(async (id, title) => {
    const updatedAt = Date.now();
    await chatDB.conversations.update(id, { title, updatedAt });
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title, updatedAt } : c))
    );
  }, []);

  const activeConversation = conversations.find((c) => c.id === activeId) || null;

  return {
    conversations,
    activeId,
    activeConversation,
    isReady,
    createConversation,
    deleteConversation,
    switchConversation,
    updateMessages,
    updateTitle,
  };
}