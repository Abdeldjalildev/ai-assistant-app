# AI Assistant

A modern, multimodal AI chat application built with **React**, **Vite**, and **Tailwind CSS**, powered by Google's **Gemini API**. Features persistent chat history, file attachments, text-to-speech, AI image generation, and full localization support with dynamic RTL/LTR layout switching.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
![Gemini](https://img.shields.io/badge/Google_Gemini_API-4285F4?logo=google)

---

## Overview

AI Assistant is a production-grade web application that provides an intelligent conversational interface with Google's Gemini models. It supports rich multimodal interactions — users can send text, images, and documents, and receive AI-generated responses and images in real time. All conversation history is persisted locally via IndexedDB, ensuring privacy and instant retrieval across sessions.

The application is architected as a multi-page React Router app with dedicated views for Chat, Voice interaction, and Settings, wrapped in a responsive glassmorphism UI.

---

## Key Features

- **Multimodal AI Chat**  
  Send text, images, PDFs, and documents. Files are encoded to Base64 `inlineData` and forwarded to Gemini's multimodal API.

- **AI Image Generation**  
  Generate images on demand via Google's Imagen model (`imagen-3.0-generate-002`).

- **Persistent Chat History**  
  Conversations and messages are stored in the browser via **Dexie.js** (IndexedDB), with full CRUD support.

- **Text-to-Speech (TTS)**  
  One-click voice playback for AI responses. Includes a Markdown normalization layer that strips symbols, URLs, and code fences before speech synthesis.

- **Dynamic Localization**  
  Full i18n support for **English**, **Arabic**, and **French**. Switching languages updates all UI strings, HTML `lang`/`dir` attributes, and TTS voice selection automatically. RTL layout is fully supported.

- **Glassmorphism UI**  
  Clean, accessible interface built with Tailwind CSS, CSS custom properties for theming, and backdrop-filter glass cards.

- **Voice Mode**  
  Dedicated page for hands-free interaction using the Web Speech API for input and TTS for output.

- **Export to PDF**  
  Download any conversation as a PDF document.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 (Functional Components + Hooks) |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| AI Backend | Google Gen AI SDK (`@google/genai`) |
| Database | Dexie.js (IndexedDB wrapper) |
| Routing | React Router DOM |
| Icons | Lucide React + React Icons (Fi) |
| Speech | Web Speech API (`SpeechSynthesis` / `SpeechRecognition`) |

---

## Project Structure
