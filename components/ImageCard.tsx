
import React from 'react';

interface ImageCardProps {
  prompt: string;
  imageUrl: string;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

export const ImageCard: React.FC<ImageCardProps> = ({ prompt, imageUrl }) => {
  const downloadFileName = prompt.toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 50) + '.jpeg';

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/20">
      <div className="aspect-square w-full bg-gray-900 flex items-center justify-center">
        <img src={imageUrl} alt={prompt} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <p className="text-gray-300 text-sm mb-4 h-10 overflow-hidden">{prompt}</p>
        <a
          href={imageUrl}
          download={downloadFileName}
          className="inline-flex items-center justify-center w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-md transition-colors"
        >
          <DownloadIcon />
          Download
        </a>
      </div>
    </div>
  );
};
