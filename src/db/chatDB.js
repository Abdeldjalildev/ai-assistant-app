import Dexie from "dexie";

/**
 * IndexedDB schema for chat conversations.
 * Each record holds a full message array and metadata.
 */
export class ChatDatabase extends Dexie {
  conversations;

  constructor() {
    super("AIAssistantDB");
    this.version(1).stores({
      conversations: "++id, title, updatedAt",
    });
  }
}

export const chatDB = new ChatDatabase();