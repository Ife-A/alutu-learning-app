'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentLesson, setCurrentLesson] = useState(null);

  // 🔄 Check browser memory automatically when the page loads
  useEffect(() => {
    const savedLesson = localStorage.getItem('activeALUTULesson');
    if (savedLesson) {
      setCurrentLesson(JSON.parse(savedLesson));
    }
  }, []);

  return (
    <main className="flex flex-col h-screen max-w-md mx-auto bg-gray-100 border-x border-gray-300">
      {/* Top Mobile Chat Header */}
      <header className="bg-emerald-600 p-4 text-white font-bold flex items-center shadow-md">
        <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center mr-3 text-lg">🧪</div>
        <div>
          <h1 className="text-sm">ALUTU Blended Learning</h1>
          <p className="text-xs text-emerald-200">
            {currentLesson ? `Chemistry: ${currentLesson.topic}` : 'Waiting for Lesson...'}
          </p>
        </div>
      </header>

      {/* Message History Feed Area */}
      <section className="flex-1 p-4 overflow-y-auto space-y-4">
        {!currentLesson ? (
          <div className="text-center py-12 text-gray-400 text-sm italic">
            No live materials published yet. Please log into the instructor suite and push a lesson!
          </div>
        ) : (
          <>
            {/* Dynamic Card 1: Lesson Note */}
            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 max-w-[85%] animate-fadeIn">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-emerald-600">📝 Lesson Note 1/2</span>
                <span className="text-[10px] text-gray-400">{currentLesson.publishedAt}</span>
              </div>
              <p className="text-sm text-gray-800">{currentLesson.lessonNote}</p>
            </div>

            {/* Dynamic Card 2: Voice Note Simulation */}
            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 max-w-[85%]">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-emerald-600">🎵 Audio Concept Summary</span>
                <span className="text-[10px] text-gray-400">{currentLesson.publishedAt}</span>
              </div>
              <div className="flex items-center space-x-3 bg-gray-50 p-2 rounded border border-gray-100">
                <button 
                  onClick={() => alert(`Playing Simulated Voice Recording:\n\n${currentLesson.voiceScript}`)}
                  className="text-emerald-600 text-lg hover:scale-110 transition-transform"
                >
                  ▶️
                </button>
                <div className="h-1 bg-gray-300 flex-1 rounded-full relative">
                  <div className="absolute left-0 top-0 h-full w-1/4 bg-emerald-500 rounded-full"></div>
                </div>
                <span className="text-xs text-gray-500">01:00</span>
              </div>
            </div>

            {/* Dynamic Card 3: Formative Quiz Component */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 max-w-[90%] border-l-4 border-l-purple-500">
              <span className="text-xs font-bold text-purple-600 block mb-2">🟢 Post-Class Verification Quiz</span>
              
              {currentLesson.quiz.map((item, qIdx) => (
                <div key={qIdx} className="mb-4 last:mb-0">
                  <p className="text-sm font-semibold text-gray-800 mb-2">Q{qIdx + 1}: {item.q}</p>
                  <div className="space-y-1.5">
                    {item.options.map((opt, oIdx) => (
                      <button 
                        key={oIdx}
                        onClick={() => {
                          if (opt === item.ans) {
                            alert("Correct! Fantastic job.");
                          } else {
                            alert(`Incorrect. The correct response is: ${item.ans}`);
                          }
                        }}
                        className="w-full text-left bg-gray-50 hover:bg-purple-50 p-2 rounded text-xs border border-gray-200 transition-colors text-gray-700 font-medium"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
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
