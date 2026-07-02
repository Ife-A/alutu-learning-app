'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [lessonsList, setLessonsList] = useState([]);

  // 📡 Helper function to synchronize the local state with active browser cache memory
  const syncLearningStream = () => {
    const savedStream = localStorage.getItem('alutu_lesson_stream');
    if (savedStream) {
      setLessonsList(JSON.parse(savedStream));
    } else {
      setLessonsList([]);
    }
  };

  useEffect(() => {
    // 1. Run immediately on initial bootup to display currently stored lessons
    syncLearningStream();

    // 2. 🌟 CRITICAL REAL-TIME CONNECTION: Set up a window listener for instant updates
    window.addEventListener('storage', syncLearningStream);

    // 3. Keep memory clean by removing the listener if the user leaves the page
    return () => {
      window.removeEventListener('storage', syncLearningStream);
    };
  }, []);

  const handleClearFeed = () => {
    if (confirm("Wipe learning stream memory profile?")) {
      localStorage.removeItem('alutu_lesson_stream');
      setLessonsList([]);
    }
  };

  return (
    <main className="flex flex-col h-screen max-w-md mx-auto bg-gray-100 border-x border-gray-300 text-gray-900">
      {/* Top Mobile Chat Header */}
      <header className="bg-emerald-600 p-4 text-white font-bold flex items-center justify-between shadow-md z-10">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center mr-3 text-lg">🧪</div>
          <div>
            <h1 className="text-sm">ALUTU Blended Learning</h1>
            <p className="text-xs text-emerald-200">Integrated Secondary Science Feed</p>
          </div>
        </div>
        <button 
          onClick={handleClearFeed}
          className="text-[10px] bg-red-700 text-white px-2 py-1 rounded hover:bg-red-800 transition-colors uppercase font-bold"
        >
          Clear Feed
        </button>
      </header>

      {/* Message History Feed Area (Scrollable container stack) */}
      <section className="flex-1 p-4 overflow-y-auto space-y-8 bg-[#efeae2]">
        {lessonsList.length === 0 ? (
          <div className="text-center py-24 text-gray-400 text-sm italic bg-white bg-opacity-60 rounded-xl p-4 m-4 shadow-sm border">
            No live materials published yet. Please log into the instructor suite and push a lesson to populate this student timeline channel thread!
          </div>
        ) : (
          lessonsList.map((lesson) => (
            <div key={lesson.id} className="space-y-3 border-b-2 border-dashed border-gray-300 pb-6 last:border-0 last:pb-0">
              
              {/* Broadcast Topic Header Stamp */}
              <div className="text-center my-2">
                <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-0.5 rounded-full text-[10px] tracking-wide shadow-sm uppercase">
                  🔔 TOPIC BROADCAST: {lesson.topic}
                </span>
              </div>

              {/* Card 1: Chat Lesson Note */}
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 max-w-[85%] transition-all animate-slideUp">
                <div className="flex justify-between items-center mb-1 border-b pb-1">
                  <span className="text-[11px] font-bold text-emerald-600">📝 Lesson Note Summary</span>
                  <span className="text-[9px] text-gray-400">{lesson.publishedAt}</span>
                </div>
                <p className="text-xs text-gray-800 leading-relaxed">{lesson.lessonNote}</p>
              </div>

              {/* Card 2: Voice Note Explainer */}
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 max-w-[85%]">
                <div className="flex justify-between items-center mb-1 border-b pb-1">
                  <span className="text-[11px] font-bold text-emerald-600">🎵 Concept Audio Summary</span>
                  <span className="text-[9px] text-gray-400">{lesson.publishedAt}</span>
                </div>
                <div className="flex items-center space-x-3 bg-gray-50 p-2 rounded border border-gray-100 mt-1">
                  <button 
                    onClick={() => alert(`Playing Broadcast Voice Recording:\n\n${lesson.voiceScript}`)}
                    className="text-emerald-600 text-lg hover:scale-110 transition-transform cursor-pointer"
                  >
                    ▶️
                  </button>
                  <div className="h-1 bg-gray-300 flex-1 rounded-full relative">
                    <div className="absolute left-0 top-0 h-full w-1/3 bg-emerald-500 rounded-full"></div>
                  </div>
                  <span className="text-[10px] text-gray-500">01:00</span>
                </div>
              </div>

              {/* Card 3: Formative Assessment Quiz Block */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 max-w-[90%] border-l-4 border-l-purple-500">
                <span className="text-[11px] font-bold text-purple-600 block mb-2 uppercase tracking-wide">🟢 Post-Class Verification Quiz</span>
                
                {lesson.quiz.map((item, qIdx) => (
                  <div key={qIdx} className="mb-4 last:mb-0">
                    <p className="text-xs font-semibold text-gray-800 mb-1.5">Q{qIdx + 1}: {item.q}</p>
                    <div className="space-y-1">
                      {item.options.map((opt, oIdx) => (
                        <button 
                          key={oIdx}
                          onClick={() => {
                            if (opt === item.ans) {
                              alert("Correct response! Continuous assessment score logged successfully. 🎯");
                            } else {
                              alert(`Incorrect response. The verified curriculum standard matches: ${item.ans}`);
                            }
                          }}
                          className="w-full text-left bg-gray-50 hover:bg-purple-50 p-2 rounded text-[11px] border border-gray-200 transition-colors text-gray-700 font-medium cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))
        )}
      </section>

      {/* Bottom Message Input Box */}
      <footer className="p-3 bg-white border-t border-gray-200 flex items-center space-x-2">
        <input 
          type="text" 
          placeholder="Type your question for class discussion..." 
          className="flex-1 bg-gray-100 p-2 rounded-full text-sm outline-none px-4 border border-gray-300 focus:border-emerald-500 text-gray-900"
        />
        <button className="bg-emerald-600 text-white p-2 rounded-full w-9 h-9 flex items-center justify-center font-bold shadow hover:bg-emerald-700">
          🚀
        </button>
      </footer>
    </main>
  );
}
