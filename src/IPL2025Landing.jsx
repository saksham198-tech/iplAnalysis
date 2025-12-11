// src/components/IPL2025Landing.jsx

import { useState, useEffect } from "react";
import {
  TrendingUp,
  Users,
  Trophy,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  Award,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Introduction from "./pages/Introduction";

const IPL2025Landing = () => {
  const [animateStats, setAnimateStats] = useState(false);
  const [showChat, setShowChat] = useState(false);
const [userInput, setUserInput] = useState("");
const [chatMessages, setChatMessages] = useState([]);

const sendMessage = async () => {
  if (!userInput.trim()) return;

  const userMessage = { role: "user", text: userInput };
  setChatMessages((prev) => [...prev, userMessage]);

  const input = userInput;
  setUserInput("");

  // Add loading message
  setChatMessages((prev) => [...prev, { role: "bot", text: "Thinking..." }]);

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key="+import.meta.env.VITE_GEMINI_API_KEY,
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
       // ... inside sendMessage function
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { 
                  text: `You are an IPL 2025 cricket expert. Keep responses concise (2-3 sentences). Question: ${input}` 
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 65536,
          },
          // Add the tools configuration here
          tools: [
            {
              googleSearch: {}
            }
          ]
        }),
// ...,
      }
    );

    // Check if response is ok
    if (!response.ok) {
      const errorData = await response.json();
      console.error("API Error Response:", errorData);
      throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
   console.log(data);
   
    console.log("Full API Response:", JSON.stringify(data, null, 2));

    // Remove "Thinking..." message
    setChatMessages((prev) => prev.slice(0, -1));

    // Check for blocked content or other issues
    if (data.promptFeedback?.blockReason) {
      throw new Error(`Content blocked: ${data.promptFeedback.blockReason}`);
    }

    if (!data.candidates || data.candidates.length === 0) {
      throw new Error("No response generated. Try rephrasing your question.");
    }

    // Get the response text
    const candidate = data.candidates[0];
    const botReply = candidate?.content?.parts?.[0]?.text;

    if (!botReply) {
      console.error("Unexpected response structure:", data);
      throw new Error("Invalid response format from API");
    }

    setChatMessages((prev) => [...prev, { role: "bot", text: botReply }]);

  } catch (error) {
    console.error("Chat error details:", error);
    
    // Remove "Thinking..." message if it exists
    setChatMessages((prev) => {
      const filtered = prev.filter(msg => msg.text !== "Thinking...");
      return [...filtered, { 
        role: "bot", 
        text: `❌ ${error.message || "Network error. Please check your internet connection and try again."}` 
      }];
    });
  }
};





  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setAnimateStats(true), 500);
  }, []);

  return (
    <div className=" min-h-screen pb-10 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white relative overflow-hidden">
      {/* Cricket Ball Animation */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-28 h-28 border-4 border-white rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 right-10 w-20 h-20 border-4 border-white rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border-4 border-white rounded-full animate-bounce delay-2000"></div>
      </div>
      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-5 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-400/30 animate-fade-in">
            <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
            <span className="text-sm font-semibold tracking-wide">
              INDIAN PREMIER LEAGUE
            </span>
            <Zap className="w-5 h-5 text-orange-400 animate-pulse" />
          </div>

          <h1 className="text-7xl font-black mt-8 animate-slide-up">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
              IPL 2025
            </span>
          </h1>

          <h2 className="text-4xl font-bold mt-4 animate-slide-up delay-100">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
              Complete Analysis Hub
            </span>
          </h2>

          <p className="text-xl text-gray-300 mt-6 max-w-4xl mx-auto animate-slide-up delay-200">
            Ultimate IPL 2025 analytics: Unveiling player highlights, and  deep cricket insights through data.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-yellow-500/30 animate-fade-in delay-300">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-lg font-bold text-yellow-400">
              Season 18 • March - June 2025
            </span>
          </div>
        </div>
      </div>


       {/* Analysis Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className=" relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10">
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 mb-6 shadow-lg transition-transform scale-110">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Team Analytics</h3>
          <p className="text-gray-300 text-sm mb-6">
            In-depth analysis of all 10 teams, Average, Runs and Wickets.
          </p>

          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            10 Teams
          </div>
          <button
            onClick={() => navigate("/teamanalytics")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>


        <div className="relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10">
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 mb-6 shadow-lg transition-transform rotate-12 scale-110">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Player Performance</h3>
          <p className="text-gray-300 text-sm mb-6">
            Orange Cap, Purple Cap contenders, Strike rate, Average, Six Hitters.
          </p>
          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            200+ Players
          </div>
          <button
            onClick={() => navigate("/playeranalytics")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r  from-purple-600 via-purple-500 to-pink-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div className="relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10">
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-600 via-orange-500 to-red-500 mb-6 shadow-lg transition-transform  scale-110">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Match Center</h3>
          <p className="text-gray-300 text-sm mb-6">
            Score Card and match insights.
          </p>
          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            74 Matches
          </div>
          <button
            onClick={() => navigate("/matchcenter")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div className="relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10">
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 mb-6 shadow-lg transition-transform  scale-110">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Season Dashboard</h3>
          <p className="text-gray-300 text-sm mb-6">
            Main Summary.
          </p>
          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            IPL 2025
          </div>
          <button
            onClick={() => navigate("/seasondashboard")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div
          className="relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer
                 hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10"
        >
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-500 mb-6 shadow-lg transition-transform scale-110">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Trends & Insights</h3>
          <p className="text-gray-300 text-sm mb-6">
            Visualizations, comparisons.
          </p>
          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            AI Powered
          </div>
          <button
            onClick={() => navigate("/insight")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div
          className="relative h-90 bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all cursor-pointer
                 hover:scale-105 border-white/40 shadow-2xl shadow-blue-500/20 : border-white/10"
        >
          <div className="absolute inline-flex p-4 rounded-xl bg-gradient-to-br from-rose-600 via-rose-500 to-pink-500 mb-6 shadow-lg transition-transform scale-110">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl mt-25 font-bold mb-2">Overall IPL 2025 Analysis</h3>
          <p className="text-gray-300 text-sm mb-6">
          Full Report.
          </p>
          <div className="absolute top-5 right-5 px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
            Expert Views
          </div>
          <button
            onClick={() => navigate("/introduction")}
            className="mt-4 pointer-events-auto w-full inline-flex items-center justify-center gap-3 py-3 rounded-xl shadow-lg font-semibold bg-gradient-to-r  from-rose-600 via-rose-500 to-pink-500 transition-all shadow-2xl"
          >
            Explore Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      {/* Stats Section */}
      <div className="max-w-6xl mx-auto mt-20">
        <h3 className="text-3xl font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          IPL 2025 By The Numbers
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Teams", value: "10" },
            { label: "Matches", value: "74" },
            { label: "Total Runs", value: "26,371" },
            { label: "Total Dot Balls", value: "5,564" },
            { label: "Total Wickets", value: "872" },
            { label: "Centuries", value: "9" },
            { label: "Venues", value: "13" },
            { label: "Winner Team", value: "RCB" }
          ].map((item, i) => (
            <div
              key={i}
              className={`
                  text-center p-6 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/10 
                  transition-all transform hover:scale-105
                  ${
                    animateStats
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }
                `}
              style={{ transitionDelay: `${0 + i * 0.1}s` }}
            >
              <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-500">
                {item.value}
              </div>
              <p className="text-sm text-gray-300 mt-2 uppercase tracking-wide">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Custom Animations */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
  animation: slideUp 1s ease-out forwards;
}

        @keyframes fadeIn {
          from { opacity: 0; } 
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out both;
        }
      `}</style>

      {/* ---------------- Chatbot Floating Button + Window ---------------- */}
<div className="fixed bottom-6 right-6 z-50">
  {/* Chat Toggle Button */}
<div className="flex flex-col items-end gap-2">

  {/* Chat Bubble (Top-Right of Button) */}
  <div className="relative max-w-xs bg-white text-gray-800 px-4 py-3 rounded-2xl shadow-lg border border-gray-200 mr-2">
    <p className="text-sm font-medium">
      Ask me Anything...
    </p>

    {/* Tail Pointer (right side) */}
    <div className="absolute right-4 -bottom-2 w-4 h-4 bg-white border-b border-l border-gray-200 rotate-45"></div>
  </div>

  {/* Chatbot Button */}
  <button
    onClick={() => setShowChat(!showChat)}
    className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-4 rounded-full shadow-xl hover:scale-110 transition"
  >
    💬
  </button>
</div>





  {/* Chat Window */}
  {showChat && (
    <div className="mt-4 w-80 h-96 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-4 flex flex-col">
      <h3 className="text-lg font-bold text-white mb-2">AI Chatbot</h3>

      {/* Messages Box */}
      <div className="flex-1 overflow-y-auto space-y-3 p-2">
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-xl text-sm ${
              msg.role === "user"
                ? "bg-purple-600 text-white self-end"
                : "bg-white/20 text-white"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="flex gap-2 mt-3">
        <input
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="flex-1 p-2 rounded-xl bg-white/20 text-white outline-none"
          placeholder="Ask something..."
        />
        <button
          onClick={sendMessage}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-xl"
        >
          ➤
        </button>
      </div>
    </div>
  )}
</div>

    </div>
  );
};

export default IPL2025Landing;
