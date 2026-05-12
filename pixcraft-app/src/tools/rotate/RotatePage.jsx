import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, Trash2, RotateCcw, RotateCw, FlipHorizontal, FlipVertical, ArrowRight, HelpCircle } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { rotateFlipImage } from './rotateLogic';

const RotatePage = () => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [format, setFormat] = useState('image/jpeg');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(null);

  const handleFileSelected = (files) => {
    const selectedFile = files[0];
    setFile(selectedFile);
    const reader = new FileReader();
    reader.addEventListener('load', () => setImageSrc(reader.result));
    reader.readAsDataURL(selectedFile);
    setProcessedFile(null);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
  };

  const handleRotate = (dir) => {
    if (dir === 'left') {
      setRotation(prev => (prev - 90) % 360);
    } else {
      setRotation(prev => (prev + 90) % 360);
    }
    setProcessedFile(null);
  };

  const toggleFlipH = () => {
    setFlipH(!flipH);
    setProcessedFile(null);
  };

  const toggleFlipV = () => {
    setFlipV(!flipV);
    setProcessedFile(null);
  };

  const applyChanges = async () => {
    setIsProcessing(true);
    try {
      const result = await rotateFlipImage(imageSrc, rotation, flipH, flipV, format);
      setProcessedFile(result);
    } catch (error) {
      console.error('Rotate error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setImageSrc(null);
    setProcessedFile(null);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Rotate Image Online Free — PixCraft"
        description="Rotate or flip JPG, PNG images online. Rotate 90°, 180°, 270° or flip horizontally and vertically."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Rotate & Flip</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Rotate your images 90 degrees or flip them instantly. Simple tools for quick fixes. 
          No upload limits, 100% free.
        </p>
      </div>

      <AdBanner slot="rotate-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Editor */}
        <div className="lg:col-span-2 space-y-8">
          {!imageSrc ? (
            <DropZone onFilesSelected={handleFileSelected} multiple={false} />
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 soft-shadow flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 px-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Preview</span>
                  <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="relative w-full h-[500px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-50 flex items-center justify-center p-8">
                  <div 
                    className="transition-all duration-300 ease-out"
                    style={{ 
                      transform: `rotate(${rotation}deg) scale(${flipH ? -1 : 1}, ${flipV ? -1 : 1})`,
                      maxWidth: '100%',
                      maxHeight: '100%'
                    }}
                  >
                    <img 
                      src={imageSrc} 
                      alt="Rotate preview" 
                      className="max-w-full max-h-[400px] object-contain shadow-xl rounded-lg"
                    />
                  </div>
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                    </div>
                  )}
                </div>

                <div className="mt-8 flex gap-4">
                  <button 
                    onClick={() => handleRotate('left')}
                    className="p-4 bg-white border border-gray-100 rounded-2xl hover:border-primary hover:text-primary transition-all soft-shadow flex flex-col items-center gap-2 group"
                  >
                    <RotateCcw className="w-6 h-6 group-active:-rotate-90 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Rotate -90°</span>
                  </button>
                  <button 
                    onClick={() => handleRotate('right')}
                    className="p-4 bg-white border border-gray-100 rounded-2xl hover:border-primary hover:text-primary transition-all soft-shadow flex flex-col items-center gap-2 group"
                  >
                    <RotateCw className="w-6 h-6 group-active:rotate-90 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Rotate +90°</span>
                  </button>
                  <div className="w-px h-16 bg-gray-100 mx-2" />
                  <button 
                    onClick={toggleFlipH}
                    className={`p-4 border rounded-2xl transition-all soft-shadow flex flex-col items-center gap-2 ${flipH ? 'bg-blue-50 border-primary text-primary' : 'bg-white border-gray-100 hover:border-gray-300'}`}
                  >
                    <FlipHorizontal className="w-6 h-6" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Flip Horizontal</span>
                  </button>
                  <button 
                    onClick={toggleFlipV}
                    className={`p-4 border rounded-2xl transition-all soft-shadow flex flex-col items-center gap-2 ${flipV ? 'bg-blue-50 border-primary text-primary' : 'bg-white border-gray-100 hover:border-gray-300'}`}
                  >
                    <FlipVertical className="w-6 h-6" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Flip Vertical</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Actions */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Action</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-3 block">Save As</label>
                <div className="grid grid-cols-3 gap-2">
                  {['image/jpeg', 'image/png', 'image/webp'].map(fmt => (
                    <button 
                      key={fmt}
                      onClick={() => setFormat(fmt)}
                      className={`py-2 rounded-lg text-[10px] font-bold border transition-all uppercase tracking-widest ${format === fmt ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-100 hover:border-gray-200'}`}
                    >
                      {fmt.split('/')[1]}
                    </button>
                  ))}
                </div>
              </div>

              {!processedFile ? (
                <button
                  onClick={applyChanges}
                  disabled={!imageSrc || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><Download className="w-5 h-5" /> Apply & Download</>}
                </button>
              ) : (
                <div className="space-y-4">
                  <a
                    href={processedFile.url}
                    download={`rotated-${file?.name || 'image.jpg'}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Image
                  </a>
                  <button
                    onClick={() => setProcessedFile(null)}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Keep Rotating
                  </button>
                </div>
              )}
            </div>
          </div>
          <AdBanner slot="rotate-side" format="rectangle" />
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
            <h4 className="font-bold text-gray-900 mb-3">Does rotation affect quality?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Rotating an image in 90-degree steps does not affect the content's quality. However, saving it as a JPG may apply a small amount of compression.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Can I flip and rotate at the same time?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes! You can apply any combination of rotations and horizontal/vertical flips before downloading your final image.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Which image formats can I rotate?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              PixCraft supports JPG, PNG, WebP, and even GIF rotation. Note that GIFs will be saved as static images (non-animated) after rotation.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is it mobile friendly?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Absolutely. Our tools are designed to work perfectly on smartphones, tablets, and desktop computers.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="rotate-bottom" format="horizontal" />
    </div>
  );
};

export default RotatePage;
