import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SettingsProvider } from "./contexts/SettingsContext.jsx";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";

const ChatPage = lazy(() => import("./pages/ChatPage"));
const VoicePage = lazy(() => import("./pages/VoicePage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] text-[var(--text-secondary)] animate-pulse">
      Loading...
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        {/*
          min-h-[100dvh] uses the dynamic viewport unit so mobile browsers
          (iOS Safari, Chrome Android) correctly account for collapsing
          toolbars. flex-col + flex-1 on <main> lets pages fill the
          remaining height without brittle calc() magic numbers.
        */}
        <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 selection:bg-sky-500/30">
          <Navbar />
          <main className="w-full max-w-6xl mx-auto px-3 sm:px-4 lg:px-8 py-3 sm:py-4 lg:py-6 flex-1 min-h-0">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/voice" element={<VoicePage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </SettingsProvider>
  );
}

export default App;