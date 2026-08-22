import { useNavigate } from "react-router-dom";
import { useTranslation } from "../hooks/useTranslation";
import { FiMessageSquare, FiMic, FiSettings } from "react-icons/fi";

function HomePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const cards = [
    {
      key: "chat",
      icon: <FiMessageSquare className="w-6 h-6" />,
      path: "/chat",
      gradient: "from-sky-400 to-blue-500",
    },
    {
      key: "voice",
      icon: <FiMic className="w-6 h-6" />,
      path: "/voice",
      gradient: "from-violet-400 to-purple-500",
    },
    {
      key: "settings",
      icon: <FiSettings className="w-6 h-6" />,
      path: "/settings",
      gradient: "from-emerald-400 to-teal-500",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto pt-12 pb-20 animate-fade-in">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          {t("app.name")}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
          {t("home.subtitle")}
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        {cards.map((card) => (
          <button
            key={card.key}
            onClick={() => navigate(card.path)}
            className="group text-left p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white mb-4 shadow-lg`}
            >
              {card.icon}
            </div>
            <h3 className="text-lg font-semibold mb-1">
              {t(`home.cards.${card.key}.title`)}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {t(`home.cards.${card.key}.desc`)}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default HomePage;