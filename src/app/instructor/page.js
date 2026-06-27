'use client';

import { useState } from 'react';

export default function InstructorConsole() {
  const [topic, setTopic] = useState('');
  const [targetClass, setTargetClass] = useState('Senior Secondary 3 (SSS 3)');
  const [generatedData, setGeneratedData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!topic.trim()) {
      alert("Please enter a subject topic first!");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedData({
        lessonNote: `Electrolysis of ${topic}: When a direct current passes through the electrolyte, ions migrate to opposite electrodes. Anions lose electrons at the anode (oxidation), while cations gain electrons at the cathode (reduction).`,
        voiceScript: `[Voice Note Guide - 60s]: 'Hello class! Today we are looking at ${topic}. Remember, the anode is positive and attracts negative ions. Pay close attention to how electrons flow...'`,
        quiz: [
          { q: "Which electrode do cations migrate toward?", options: ["Anode", "Cathode", "Salt Bridge"], ans: "Cathode" },
          { q: "What chemical process occurs exclusively at the anode?", options: ["Reduction", "Oxidation", "Neutralization"], ans: "Oxidation" }
        ]
      });
      setIsGenerating(false);
    }, 1500);
  };

  const handlePublish = () => {
    if (!generatedData) return;
    const lessonPackage = {
      topic: topic,
      lessonNote: generatedData.lessonNote,
      voiceScript: generatedData.voiceScript,
      quiz: generatedData.quiz,
      publishedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    localStorage.setItem('activeALUTULesson', JSON.stringify(lessonPackage));
    alert(`Success! Lesson on ${topic} has been pushed directly to the Student Feed.`);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-2xl mx-auto border-x border-gray-200 text-gray-900 pb-32">
      <header className="border-b pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">👨‍🏫 ALUTU Instructor Suite</h1>
        <p className="text-sm text-gray-500">Department of Educational Technology Doctoral Research Engine</p>
      </header>

      {/* Input Configuration Panel */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Create Pre-Class Materials</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Subject Topic</label>
            <input 
              type="text" 
              value={topic} 
              onChange={(e) => setTopic(e.target.value)} 
              placeholder="e.g., Chemical Bonding, Electrolysis, Genetics..." 
              className="w-full bg-white p-3 rounded-lg text-sm border border-gray-300 outline-none focus:border-emerald-500 shadow-sm text-gray-900" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Target Class</label>
            <select 
              value={targetClass} 
              onChange={(e) => setTargetClass(e.target.value)} 
              className="w-full bg-white p-3 rounded-lg text-sm border border-gray-300 outline-none focus:border-emerald-500 shadow-sm text-gray-900"
            >
              <option>Senior Secondary 1 (SSS 1)</option>
              <option>Senior Secondary 2 (SSS 2)</option>
              <option>Senior Secondary 3 (SSS 3)</option>
            </select>
          </div>
          <button 
            onClick={handleGenerate} 
            disabled={isGenerating} 
            className="w-full bg-emerald-600 text-white font-medium p-3 rounded-lg text-sm shadow hover:bg-emerald-700 transition-colors disabled:bg-emerald-400"
          >
            {isGenerating ? "🧠 AI Engine Compiling Content..." : "✨ Generate AI Lesson Flow"}
          </button>
        </div>
      </section>

      {/* Dynamic Content Preview Box */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">AI Architectural Preview Log</h3>
        {!generatedData ? (
          <p className="text-sm text-gray-400 italic">
            Enter a topic above and click generate to build the timeline view.
          </p>
        ) : (
          <div className="space-y-6">
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg">
              <h4 className="text-xs font-bold text-emerald-800 mb-1">📱 STEP 1: CHAT NOTE MESSAGE</h4>
              <p className="text-sm text-gray-800">{generatedData.lessonNote}</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
              <h4 className="text-xs font-bold text-blue-800 mb-1">🎵 STEP 2: VOICE NOTE AUDIO SCRIPT</h4>
              <p className="text-sm text-gray-800 italic">{generatedData.voiceScript}</p>
            </div>
            <div className="bg-purple-50 border border-purple-100 p-4 rounded-lg">
              <h4 className="text-xs font-bold text-purple-800 mb-2">🟢 STEP 3: POST-CLASS QUIZ</h4>
              {generatedData.quiz.map((qItem, idx) => (
                <div key={idx} className="mb-3 last:mb-0 text-sm">
                  <p className="font-semibold text-gray-800">Q{idx + 1}: {qItem.q}</p>
                  <div className="flex gap-2 mt-1">
                    {qItem.options.map((opt, oIdx) => (
                      <span key={oIdx} className="bg-white px-2 py-1 rounded border text-xs text-gray-600">
                        {opt} {opt === qItem.ans && "✅"}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Container with significant top spacing (mt-12) and clear left offset (pl-16) */}
            <div className="flex items-center justify-start pl-36 mt-12 space-x-4 pt-6 border-t border-gray-100">
                <button 
                    onClick={handlePublish} 
                    className="bg-gray-800 !bg-gray-800 hover:bg-gray-900 text-white font-semibold py-5 px-10 rounded-xl text-base tracking-wide transition-colors shadow-md cursor-pointer block whitespace-nowrap"
                    style={{ backgroundColor: '#1f2937' }}
                >
                    Publish Lesson Flow
                </button>
                <span className="text-2xl animate-bounce" aria-hidden="true">🚀</span>
            </div>

          </div>
        )}
      </section>
    </main>
  );
}
