import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, Trash2, Smile, ArrowRight, HelpCircle, Palette, Type } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { generateMeme, MEME_TEMPLATES } from './memeLogic';

const MemePage = () => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [topText, setTopText] = useState('TOP TEXT');
  const [bottomText, setBottomText] = useState('BOTTOM TEXT');
  const [fontSize, setFontSize] = useState(100);
  const [textColor, setTextColor] = useState('#ffffff');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [showStroke, setShowStroke] = useState(true);
  const [fontFamily, setFontFamily] = useState('Impact');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(null);

  const handleFileSelected = (files) => {
    const selectedFile = files[0];
    setFile(selectedFile);
    const reader = new FileReader();
    reader.addEventListener('load', () => setImageSrc(reader.result));
    reader.readAsDataURL(selectedFile);
    setProcessedFile(null);
  };

  const selectTemplate = (url) => {
    setImageSrc(url);
    setFile({ name: 'meme-template.jpg' });
    setProcessedFile(null);
  };

  const handleGenerate = async () => {
    setIsProcessing(true);
    try {
      const result = await generateMeme(imageSrc, {
        topText,
        bottomText,
        fontSize,
        textColor,
        strokeColor,
        showStroke,
        fontFamily
      });
      setProcessedFile(result);
    } catch (error) {
      console.error('Meme error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setImageSrc(null);
    setProcessedFile(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Free Meme Generator Online — PixCraft"
        description="Create funny memes online for free. Upload any image, add top and bottom text, customize font and color."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Meme Generator</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Create funny memes in seconds. Choose a template or upload your own photo. 
          Everything stays in your browser.
        </p>
      </div>

      <AdBanner slot="meme-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Editor */}
        <div className="lg:col-span-2 space-y-8">
          {!imageSrc ? (
            <div className="space-y-8">
              <DropZone onFilesSelected={handleFileSelected} multiple={false} />
              
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Smile className="w-5 h-5 text-primary" /> Popular Templates
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {MEME_TEMPLATES.map(temp => (
                    <button 
                      key={temp.id}
                      onClick={() => selectTemplate(temp.url)}
                      className="group relative aspect-square bg-gray-100 rounded-xl overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                    >
                      <img src={temp.url} alt={temp.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center text-[10px] text-white font-bold uppercase">
                        {temp.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 soft-shadow flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 px-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {processedFile ? 'Result' : 'Meme Preview'}
                  </span>
                  <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="relative w-full min-h-[400px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-50 flex items-center justify-center p-4">
                  <img 
                    src={processedFile ? processedFile.url : imageSrc} 
                    alt="Meme preview" 
                    className="max-w-full max-h-[600px] object-contain shadow-xl rounded-lg"
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Controls */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Meme Settings</h3>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Top Text</label>
                  <textarea 
                    value={topText}
                    onChange={(e) => setTopText(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm uppercase"
                    rows="2"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Bottom Text</label>
                  <textarea 
                    value={bottomText}
                    onChange={(e) => setBottomText(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold text-sm uppercase"
                    rows="2"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Font Size</label>
                    <input 
                      type="range" min="10" max="200" value={fontSize}
                      onChange={(e) => setFontSize(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Text Color</label>
                    <input 
                      type="color" value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="h-10 w-16 p-1 bg-gray-50 border border-gray-100 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Stroke</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" checked={showStroke}
                        onChange={(e) => setShowStroke(e.target.checked)}
                        className="w-4 h-4 rounded text-primary focus:ring-primary"
                      />
                      <input 
                        type="color" value={strokeColor}
                        onChange={(e) => setStrokeColor(e.target.value)}
                        disabled={!showStroke}
                        className={`h-10 w-16 p-1 bg-gray-50 border border-gray-100 rounded-lg cursor-pointer ${!showStroke && 'opacity-20'}`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-3 block">Font Family</label>
                  <select 
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none font-bold text-sm"
                  >
                    <option value="Impact">Impact (Classic)</option>
                    <option value="Arial Black">Arial Black</option>
                    <option value="Comic Sans MS">Comic Sans</option>
                    <option value="Helvetica">Helvetica</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-50 space-y-4">
                <button
                  onClick={handleGenerate}
                  disabled={!imageSrc || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Generate Meme'}
                </button>

                {processedFile && (
                  <a
                    href={processedFile.url}
                    download={`meme-${file?.name || 'generator.jpg'}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Meme
                  </a>
                )}
              </div>
            </div>
          </div>
          <AdBanner slot="meme-side" format="rectangle" />
        </div>
      </div>

      {/* FAQ Section */}
      <section className="mt-24 pt-20 border-t border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary" />
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Can I use my own photos?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes! You can upload any image from your computer or phone to turn it into a meme. We support JPG, PNG, and WebP.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">What font is used for memes?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              The classic meme font is "Impact". We provide it by default along with other popular options like Arial Black and Comic Sans.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Are my memes private?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Absolutely. Just like our other tools, the meme generator works locally. Your images and text are never uploaded to any server.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">How do I add multiple lines of text?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Simply press "Enter" in the text areas to create a new line. The text will automatically align and adjust on the preview.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="meme-bottom" format="horizontal" />
    </div>
  );
};

export default MemePage;
