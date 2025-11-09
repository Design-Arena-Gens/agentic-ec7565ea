'use client';

import { useState } from 'react';
import { Sparkles, Wand2, Download, Share2, Image as ImageIcon, Zap, Settings } from 'lucide-react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [style, setStyle] = useState('realistic');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);

    // Simulate image generation with a delay
    setTimeout(() => {
      // Use a placeholder image service
      const width = aspectRatio === '16:9' ? 1024 : aspectRatio === '9:16' ? 576 : 768;
      const height = aspectRatio === '16:9' ? 576 : aspectRatio === '9:16' ? 1024 : 768;
      setGeneratedImage(`https://picsum.photos/${width}/${height}?random=${Date.now()}`);
      setGenerating(false);
    }, 2000);
  };

  const examplePrompts = [
    "A futuristic cityscape at sunset with flying cars",
    "Ethereal forest with glowing mushrooms and fireflies",
    "Cyberpunk street market with neon lights",
    "Ancient temple in the clouds surrounded by dragons"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-purple-500" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Flux AI
              </h1>
            </div>
            <nav className="flex items-center gap-6">
              <button className="text-gray-300 hover:text-white transition">Gallery</button>
              <button className="text-gray-300 hover:text-white transition">Pricing</button>
              <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Create Stunning AI Images
          </h2>
          <p className="text-xl text-gray-400">
            Transform your imagination into reality with advanced AI technology
          </p>
        </div>

        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
            <div className="mb-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to create..."
                className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none h-32"
              />
            </div>

            {/* Options */}
            <div className="flex flex-wrap gap-4 mb-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Aspect Ratio</label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="1:1">Square (1:1)</option>
                  <option value="16:9">Landscape (16:9)</option>
                  <option value="9:16">Portrait (9:16)</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="realistic">Realistic</option>
                  <option value="artistic">Artistic</option>
                  <option value="anime">Anime</option>
                  <option value="3d">3D Render</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating || !prompt.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2"
            >
              {generating ? (
                <>
                  <Zap className="w-5 h-5 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate Image
                </>
              )}
            </button>
          </div>

          {/* Example Prompts */}
          <div className="mt-6">
            <p className="text-sm text-gray-400 mb-3">Try these prompts:</p>
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(example)}
                  className="bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-300 transition"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Generated Image */}
        {generatedImage && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
              <div className="relative group">
                <img
                  src={generatedImage}
                  alt="Generated"
                  className="w-full rounded-xl"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4 rounded-xl">
                  <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 p-3 rounded-lg transition">
                    <Download className="w-6 h-6" />
                  </button>
                  <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 p-3 rounded-lg transition">
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-gray-400 text-sm">{prompt}</p>
                <button className="text-purple-400 hover:text-purple-300 text-sm font-semibold transition">
                  Remix
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
            <div className="bg-purple-600/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-400">Generate high-quality images in seconds with our optimized AI models</p>
          </div>

          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
            <div className="bg-pink-600/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <ImageIcon className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">High Resolution</h3>
            <p className="text-gray-400">Create stunning images up to 4K resolution with incredible detail</p>
          </div>

          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700">
            <div className="bg-blue-600/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Settings className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Full Control</h3>
            <p className="text-gray-400">Customize every aspect with advanced parameters and settings</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>© 2024 Flux AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
