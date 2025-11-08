
import React, { useState, useCallback } from 'react';
import { generateKeywords } from './services/geminiService';
import { KeywordResults } from './types';
import { InputForm } from './components/InputForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { YouTubeIcon } from './components/icons';

function App() {
  const [results, setResults] = useState<KeywordResults | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (topic: string, link: string) => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const generatedResults = await generateKeywords(topic, link);
      setResults(generatedResults);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div 
        className="fixed inset-0 z-0 opacity-10" 
        style={{
          backgroundImage: 'radial-gradient(circle at top left, #4f46e5 0%, transparent 40%), radial-gradient(circle at bottom right, #a855f7 0%, transparent 50%)'
        }}>
      </div>
      <main className="relative z-10 max-w-4xl mx-auto flex flex-col items-center space-y-8">
        <header className="text-center w-full">
            <div className="flex justify-center items-center gap-4 mb-2">
                <YouTubeIcon className="w-16 h-16 text-red-600" />
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">
                    AI SEO Booster
                </h1>
            </div>
            <p className="text-lg text-gray-400">
                Generate Powerful Keywords to Rank Your YouTube Videos Higher
            </p>
        </header>

        <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
          <InputForm onSubmit={handleGenerate} loading={loading} />
        </div>

        <div className="w-full max-w-2xl">
          <ResultsDisplay results={results} loading={loading} error={error} />
        </div>
        
        <footer className="text-center text-gray-500 text-sm mt-8 pb-4">
            <p>Powered by Google Gemini. For educational and demonstrative purposes.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
