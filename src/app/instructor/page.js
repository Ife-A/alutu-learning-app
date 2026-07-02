'use client';
import { useState } from 'react';

export default function InstructorConsole() {
  const [topic, setTopic] = useState('');
  const [targetClass, setTargetClass] = useState('Senior Secondary 3 (SSS 3)');
  const [generatedData, setGeneratedData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter a subject topic first!");
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, classLevel: targetClass })
      });

      const result = await response.json();

      if (response.ok) {
        setGeneratedData(result);
      } else {
        const errorText = typeof result.error === 'object' 
          ? (result.error.message || JSON.stringify(result.error)) 
          : result.error;
        alert(`AI Engine Status: ${errorText || 'Server limit reached. Please wait 1 minute before retrying.'}`);
      }
    } catch (err) {
      alert(`Network error connecting to AI engine: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = () => {
    if (!generatedData) return;
    
    const newLesson = {
      id: Date.now(), // Unique ID for each message block
      topic: topic,
      lessonNote: generatedData.lessonNote,
      voiceScript: generatedData.voiceScript,
      quiz: generatedData.quiz,
      publishedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // 📦 Retrieve old array list, or start a clean empty one if it doesn't exist
    const currentTimeline = JSON.parse(localStorage.getItem('alutu_lesson_stream')) || [];
    
    // Append the new lesson directly to the end of the timeline
    currentTimeline.push(newLesson);
    
    // Save the expanded timeline array back into browser memory
    localStorage.setItem('alutu_lesson_stream', JSON.stringify(currentTimeline));
    
    alert(`Success! Lesson flow for "${topic}" appended to the Student Telegram-style feed.`);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-2xl mx-auto border-x border-gray-200 text-gray-900 pb-32">
      <header className="border-b pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">👨‍🏫 ALUTU Instructor Suite</h1>
        <p className="text-sm text-gray-500">Department of Educational Technology Doctoral Research Engine</p>
      </header>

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

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">AI Architectural Preview Log</h3>
        {!generatedData ? (
          <p className="text-sm text-gray-400 italic">Enter a topic above and click generate to build the timeline view.</p>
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
                  <div className="flex flex-col gap-1.5 mt-1">
                    {qItem.options.map((opt, oIdx) => (
                      <span key={oIdx} className="bg-white px-2 py-1 rounded border text-xs text-gray-600 w-full block">
                        {opt} {opt === qItem.ans && "✅"}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end space-x-2 pt-4 border-t border-gray-100 pr-12">
              <button 
                onClick={handlePublish}
                className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-2 px-5 rounded-lg text-xs transition-colors shadow-sm cursor-pointer"
              >
                Publish
              </button>
              <span className="text-xl">🚀</span>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
