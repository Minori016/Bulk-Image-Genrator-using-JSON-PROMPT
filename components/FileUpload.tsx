
import React, { useState, useCallback } from 'react';
import type { PromptItem } from '../types';

interface FileUploadProps {
  onFileLoaded: (prompts: PromptItem[]) => void;
}

const FileUploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

export const FileUpload: React.FC<FileUploadProps> = ({ onFileLoaded }) => {
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setFileName(file.name);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = JSON.parse(text);

        if (!Array.isArray(data)) {
          throw new Error('JSON is not an array.');
        }

        const prompts: PromptItem[] = data.map((item, index) => {
          if (typeof item !== 'object' || item === null || typeof item.prompt !== 'string') {
            throw new Error(`Invalid item at index ${index}. Each item must be an object with a "prompt" string.`);
          }
          return {
            id: `prompt-${Date.now()}-${index}`,
            prompt: item.prompt,
          };
        });
        onFileLoaded(prompts);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to parse JSON file.';
        setError(`Error parsing file: ${message}`);
        onFileLoaded([]);
      }
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        onFileLoaded([]);
    };
    reader.readAsText(file);
  }, [onFileLoaded]);

  return (
    <div className="w-full">
      <label
        htmlFor="file-upload"
        className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-700/80 transition-colors"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <FileUploadIcon/>
            <p className="mb-2 text-sm text-gray-400">
                <span className="font-semibold text-cyan-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">JSON file with prompts</p>
        </div>
        <input id="file-upload" type="file" className="hidden" accept=".json" onChange={handleFileChange} />
      </label>
      {fileName && <p className="mt-2 text-sm text-center text-gray-400">Selected file: {fileName}</p>}
      {error && <p className="mt-2 text-sm text-center text-red-400">{error}</p>}
      <div className="mt-6 text-xs text-gray-500 bg-gray-900 p-3 rounded-md">
        <p className="font-mono font-bold text-gray-400">Example JSON format:</p>
        <pre className="mt-1 text-gray-400 overflow-auto">
{`[
  { "prompt": "A majestic lion in a futuristic city" },
  { "prompt": "A serene beach at sunset with bioluminescent waves" }
]`}
        </pre>
      </div>
    </div>
  );
};
