
import React, { useState, useCallback } from 'react';
import { KeywordResults } from '../types';
import { KeywordPill } from './KeywordPill';
import { CopyIcon, CheckIcon } from './icons';

interface ResultsDisplayProps {
  results: KeywordResults | null;
  loading: boolean;
  error: string | null;
}

const ResultSection: React.FC<{ title: string; children: React.ReactNode; dataToCopy: string[] | string }> = ({ title, children, dataToCopy }) => {
    const [copied, setCopied] = useState(false);

    const handleCopyAll = useCallback(() => {
        const textToCopy = Array.isArray(dataToCopy) ? dataToCopy.join(', ') : dataToCopy;
        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    }, [dataToCopy]);

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-indigo-400">{title}</h3>
                <button 
                    onClick={handleCopyAll}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors p-2 rounded-md -mr-2"
                    aria-label={`Copy all ${title}`}
                >
                    {copied ? <CheckIcon className="w-4 h-4 text-green-400" /> : <CopyIcon className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy All'}
                </button>
            </div>
            {children}
        </div>
    );
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, loading, error }) => {
  if (loading) {
    return (
      <div className="text-center p-10">
        <div className="flex justify-center items-center space-x-2">
            <div className="w-4 h-4 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
            <div className="w-4 h-4 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-4 h-4 bg-indigo-400 rounded-full animate-pulse"></div>
        </div>
        <p className="mt-4 text-gray-400">AI is thinking... this may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-10 bg-red-900/20 border border-red-500 rounded-lg">
        <h3 className="text-red-400 font-semibold">An Error Occurred</h3>
        <p className="text-gray-300 mt-2">{error}</p>
      </div>
    );
  }

  if (!results) {
    return (
        <div className="text-center p-10 bg-gray-800/50 border border-dashed border-gray-700 rounded-lg">
            <p className="text-gray-400">Your generated keywords will appear here.</p>
        </div>
    );
  }

  return (
    <div className="w-full space-y-6 animate-fade-in">
        <ResultSection title="Title Suggestions" dataToCopy={results.titleSuggestions}>
            <ul className="space-y-3">
            {results.titleSuggestions.map((title, index) => (
                <li key={index} className="text-gray-300 bg-gray-900/50 p-3 rounded-md border border-gray-700">
                    {title}
                </li>
            ))}
            </ul>
        </ResultSection>

        <ResultSection title="SEO Tags" dataToCopy={results.tags}>
            <div className="flex flex-wrap gap-2">
            {results.tags.map((tag, index) => (
                <KeywordPill key={index} keyword={tag} />
            ))}
            </div>
        </ResultSection>

        <ResultSection title="Description Keywords" dataToCopy={results.descriptionKeywords}>
            <p className="text-gray-400 mb-4 italic text-sm">
                Weave these long-tail keywords naturally into your video description.
            </p>
            <div className="flex flex-wrap gap-2">
            {results.descriptionKeywords.map((keyword, index) => (
                <KeywordPill key={index} keyword={keyword} />
            ))}
            </div>
        </ResultSection>
    </div>
  );
};
