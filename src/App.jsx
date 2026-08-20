import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SettingsProvider } from "./contexts/SettingsContext";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";
import "./styles/App.css";

// Lazy-load secondary pages so the initial bundle stays lean.
const ChatPage = lazy(() => import("./pages/ChatPage"));
const VoicePage = lazy(() => import("./pages/VoicePage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

/**
 * Minimal fallback shown while a code-split chunk is being fetched.
 */
function PageLoader() {
  return (
    <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
      Loading...
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <div className="app-container">
          <Navbar />

          <div className="content">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/voice" element={<VoicePage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </Suspense>
          </div>
        </div>
      </BrowserRouter>
    </SettingsProvider>
  );
}

export default App;