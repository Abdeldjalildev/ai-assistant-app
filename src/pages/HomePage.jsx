
import { useNavigate } from "react-router-dom";
import { FaComments, FaMicrophone, FaCog } from "react-icons/fa";
import "../styles/Home.css";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="container home-container">
      
      {/* Page Header */}
      <h1>Welcome to AI Assistant</h1>

      {/* Navigation Buttons */}
      <div className="home-buttons">

        {/* Chat Button */}
        <button
          className="home-btn chat-btn"
          onClick={() => navigate("/chat")}
        >
          <FaComments className="btn-icon" />
          <span>Chat Assistant</span>
        </button>

        {/* Voice Button */}
        <button
          className="home-btn voice-btn"
          onClick={() => navigate("/voice")}
        >
          <FaMicrophone className="btn-icon" />
          <span>Quick Voice Question</span>
        </button>

        {/* Settings Button */}
        <button
          className="home-btn settings-btn"
          onClick={() => navigate("/settings")}
        >
          <FaCog className="btn-icon" />
          <span>Settings</span>
        </button>

      </div>
    </div>
  );
}

export default HomePage;