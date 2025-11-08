
import React, { useState, useCallback } from 'react';
import { CopyIcon, CheckIcon } from './icons';

interface KeywordPillProps {
  keyword: string;
}

export const KeywordPill: React.FC<KeywordPillProps> = ({ keyword }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(keyword).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [keyword]);

  return (
    <div
      onClick={handleCopy}
      className="group relative flex items-center bg-gray-700 hover:bg-indigo-600 text-gray-200 text-sm font-medium px-3 py-1.5 rounded-full cursor-pointer transition-all duration-200"
    >
      <span>{keyword}</span>
      <div className="absolute inset-0 flex items-center justify-center bg-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {copied ? (
          <CheckIcon className="w-4 h-4 text-white" />
        ) : (
          <CopyIcon className="w-4 h-4 text-white" />
        )}
      </div>
    </div>
  );
};
