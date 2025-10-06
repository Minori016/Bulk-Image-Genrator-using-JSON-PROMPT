
import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { ImageCard } from './components/ImageCard';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { GeneratedImage, PromptItem } from './types';
import { generateImage } from './services/geminiService';

const App: React.FC = () => {
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileLoaded = (loadedPrompts: PromptItem[]) => {
    setPrompts(loadedPrompts);
    setGeneratedImages([]);
    setError(null);
  };

  const handleGeneration = useCallback(async () => {
    if (prompts.length === 0) {
      setError('No prompts loaded. Please upload a JSON file.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const imagePromises = prompts.map(item =>
        generateImage(item.prompt).then(imageUrl => ({
          id: item.id,
          prompt: item.prompt,
          imageUrl,
        }))
      );

      const results = await Promise.all(imagePromises);
      setGeneratedImages(results);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  }, [prompts]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">Upload Your Prompts</h2>
            <p className="text-gray-400">
              Upload a JSON file containing an array of objects, each with a "prompt" key.
            </p>
          </div>

          <FileUpload onFileLoaded={handleFileLoaded} />

          {prompts.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-green-400 mb-4">{prompts.length} prompts loaded successfully.</p>
              <button
                onClick={handleGeneration}
                disabled={isLoading}
                className="bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
              >
                {isLoading ? 'Generating...' : 'Generate Images'}
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="max-w-4xl mx-auto mt-8 p-4 bg-red-900 border border-red-700 text-red-200 rounded-lg text-center">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        <div className="mt-12">
          {isLoading && <Loader />}
          {generatedImages.length > 0 && (
            <div>
              <h3 className="text-3xl font-bold text-center mb-8 text-cyan-400">Generated Images</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {generatedImages.map((image) => (
                  <ImageCard key={image.id} prompt={image.prompt} imageUrl={image.imageUrl} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
          <p>Powered by Gemini API. Built by a world-class React engineer.</p>
      </footer>
    </div>
  );
};

export default App;
