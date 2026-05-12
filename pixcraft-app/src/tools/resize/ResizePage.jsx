import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, Trash2, Link as LinkIcon, Link2Off, ArrowRight, HelpCircle, LayoutGrid } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { resizeImage, getImageDimensions } from './resizeLogic';

const ResizePage = () => {
  const [file, setFile] = useState(null);
  const [originalDims, setOriginalDims] = useState({ width: 0, height: 0 });
  const [newDims, setNewDims] = useState({ width: 0, height: 0 });
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState('image/jpeg');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(null);
  const [resizeMethod, setResizeMethod] = useState('pixels'); // 'pixels' or 'percentage'
  const [percentage, setPercentage] = useState(50);

  const handleFileSelected = async (files) => {
    const selectedFile = files[0];
    setFile(selectedFile);
    const dims = await getImageDimensions(selectedFile);
    setOriginalDims(dims);
    setNewDims(dims);
    setProcessedFile(null);
  };

  const handleWidthChange = (e) => {
    const w = parseInt(e.target.value) || 0;
    if (lockAspect && originalDims.width > 0) {
      const h = Math.round((w / originalDims.width) * originalDims.height);
      setNewDims({ width: w, height: h });
    } else {
      setNewDims(prev => ({ ...prev, width: w }));
    }
  };

  const handleHeightChange = (e) => {
    const h = parseInt(e.target.value) || 0;
    if (lockAspect && originalDims.height > 0) {
      const w = Math.round((h / originalDims.height) * originalDims.width);
      setNewDims({ width: w, height: h });
    } else {
      setNewDims(prev => ({ ...prev, height: h }));
    }
  };

  const handlePercentageChange = (p) => {
    setPercentage(p);
    const w = Math.round((p / 100) * originalDims.width);
    const h = Math.round((p / 100) * originalDims.height);
    setNewDims({ width: w, height: h });
  };

  const applyPreset = (w, h) => {
    setResizeMethod('pixels');
    if (h === 0) { // Square preset
      setNewDims({ width: w, height: w });
      setLockAspect(false);
    } else {
      setNewDims({ width: w, height: h });
      setLockAspect(false); // Presets usually override aspect ratio or user expects exact size
    }
  };

  const handleResize = async () => {
    setIsProcessing(true);
    try {
      const result = await resizeImage(file, newDims.width, newDims.height, format);
      setProcessedFile(result);
    } catch (error) {
      console.error('Resize error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setProcessedFile(null);
    setOriginalDims({ width: 0, height: 0 });
    setNewDims({ width: 0, height: 0 });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Resize Image Online Free — PixCraft"
        description="Resize JPG and PNG images by pixels or percentage online. Free, fast, no signup."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Resize Image</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Change image dimensions by pixels or percentage. Perfect for social media, web optimization, and more. 
          All processing is done in your browser.
        </p>
      </div>

      <AdBanner slot="resize-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Editor */}
        <div className="lg:col-span-2 space-y-8">
          {!file ? (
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
                <div className="relative max-w-full overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center min-h-[300px] w-full border border-gray-50">
                  <img 
                    src={processedFile ? processedFile.url : URL.createObjectURL(file)} 
                    alt="Resize preview" 
                    className="max-w-full max-h-[500px] object-contain transition-all duration-300"
                    style={{ 
                      width: processedFile ? 'auto' : 'auto',
                    }}
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                    </div>
                  )}
                </div>
                <div className="mt-4 flex gap-8 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <div className="flex flex-col items-center">
                    <span>Original</span>
                    <span className="text-gray-900 mt-1">{originalDims.width} × {originalDims.height} px</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span>New</span>
                    <span className="text-primary mt-1">{newDims.width} × {newDims.height} px</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button 
                  onClick={() => applyPreset(1920, 1080)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl text-center hover:border-primary hover:text-primary transition-all soft-shadow"
                >
                  <div className="text-xs font-bold uppercase mb-1">Full HD</div>
                  <div className="text-sm">1920×1080</div>
                </button>
                <button 
                  onClick={() => applyPreset(1280, 720)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl text-center hover:border-primary hover:text-primary transition-all soft-shadow"
                >
                  <div className="text-xs font-bold uppercase mb-1">HD</div>
                  <div className="text-sm">1280×720</div>
                </button>
                <button 
                  onClick={() => applyPreset(1080, 1080)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl text-center hover:border-primary hover:text-primary transition-all soft-shadow"
                >
                  <div className="text-xs font-bold uppercase mb-1">Square</div>
                  <div className="text-sm">1080×1080</div>
                </button>
                <button 
                  onClick={() => applyPreset(800, 600)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl text-center hover:border-primary hover:text-primary transition-all soft-shadow"
                >
                  <div className="text-xs font-bold uppercase mb-1">Standard</div>
                  <div className="text-sm">800×600</div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Controls */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Resize Settings</h3>
            
            <div className="space-y-6">
              {/* Method Toggle */}
              <div className="flex p-1 bg-gray-100 rounded-xl">
                <button 
                  onClick={() => setResizeMethod('pixels')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${resizeMethod === 'pixels' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  By Pixels
                </button>
                <button 
                  onClick={() => setResizeMethod('percentage')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${resizeMethod === 'percentage' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  By %
                </button>
              </div>

              {resizeMethod === 'pixels' ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Width (px)</label>
                      <input 
                        type="number" 
                        value={newDims.width}
                        onChange={handleWidthChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                      />
                    </div>
                    <button 
                      onClick={() => setLockAspect(!lockAspect)}
                      className={`mt-6 p-3 rounded-xl transition-all ${lockAspect ? 'bg-blue-50 text-primary' : 'bg-gray-50 text-gray-400'}`}
                    >
                      {lockAspect ? <LinkIcon className="w-5 h-5" /> : <Link2Off className="w-5 h-5" />}
                    </button>
                    <div className="flex-1">
                      <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Height (px)</label>
                      <input 
                        type="number" 
                        value={newDims.height}
                        onChange={handleHeightChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-gray-700">Resize Percentage</label>
                    <span className="text-primary font-bold">{percentage}%</span>
                  </div>
                  <input 
                    type="range"
                    min="1"
                    max="200"
                    value={percentage}
                    onChange={(e) => handlePercentageChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {[25, 50, 75, 100].map(p => (
                      <button 
                        key={p}
                        onClick={() => handlePercentageChange(p)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-all ${percentage === p ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-100 hover:border-gray-300'}`}
                      >
                        {p}%
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-50">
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
                  onClick={handleResize}
                  disabled={!file || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><LayoutGrid className="w-5 h-5" /> Resize Image</>}
                </button>
              ) : (
                <div className="space-y-4">
                  <a
                    href={processedFile.url}
                    download={`resized-${processedFile.name}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Image
                  </a>
                  <button
                    onClick={() => setProcessedFile(null)}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Adjust More
                  </button>
                </div>
              )}
            </div>
          </div>
          <AdBanner slot="resize-side" format="rectangle" />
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
            <h4 className="font-bold text-gray-900 mb-3">Does resizing reduce image quality?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Resizing an image smaller usually preserves quality well. However, enlarging an image beyond its original dimensions can make it look blurry or pixelated.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">What is "Lock Aspect Ratio"?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Aspect ratio is the relationship between width and height. Locking it ensures your image doesn't look "stretched" or "squashed" when you change one dimension.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Which format should I choose?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              JPG is best for photos. PNG is best for graphics with transparency or sharp text. WebP offers the best compression for modern websites.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is it safe to use PixCraft?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Absolutely! Your images never leave your computer. All the "magic" happens right inside your browser window using HTML5 technology.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="resize-bottom" format="horizontal" />
    </div>
  );
};

export default ResizePage;
