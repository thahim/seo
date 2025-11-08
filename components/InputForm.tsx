
import React, { useState } from 'react';

interface InputFormProps {
    onSubmit: (topic: string, link: string) => void;
    loading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, loading }) => {
    const [topic, setTopic] = useState('');
    const [link, setLink] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (topic.trim() && !loading) {
            onSubmit(topic, link);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">
                    Video Title or Topic <span className="text-red-400">*</span>
                </label>
                <input
                    id="topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., 'How to bake a sourdough bread'"
                    required
                    className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                />
            </div>
            <div>
                <label htmlFor="link" className="block text-sm font-medium text-gray-300 mb-2">
                    YouTube Link (Optional)
                </label>
                <input
                    id="link"
                    type="url"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                />
            </div>
            <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="w-full flex justify-center items-center bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-200 shadow-lg shadow-indigo-500/20"
            >
                {loading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : 'Generate Keywords'}
            </button>
        </form>
    );
};
