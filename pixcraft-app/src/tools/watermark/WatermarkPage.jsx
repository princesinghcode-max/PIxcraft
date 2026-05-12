import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, Trash2, Type, Image as ImageIcon, Grid3X3, ArrowRight, HelpCircle, LayoutGrid } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { addWatermark } from './watermarkLogic';

const WatermarkPage = () => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [wmType, setWmType] = useState('text'); // 'text' or 'image'
  const [text, setText] = useState('PixCraft');
  const [fontSize, setFontSize] = useState(48);
  const [color, setColor] = useState('#ffffff');
  const [opacity, setOpacity] = useState(50);
  const [position, setPosition] = useState('center');
  const [tile, setTile] = useState(false);
  const [wmFile, setWmFile] = useState(null);
  const [wmSize, setWmSize] = useState(20);
  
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

  const handleWmFileSelected = (files) => {
    setWmFile(files[0]);
    setProcessedFile(null);
  };

  const applyWatermark = async () => {
    setIsProcessing(true);
    try {
      const result = await addWatermark(imageSrc, {
        type: wmType,
        text,
        fontSize,
        color,
        opacity,
        position,
        tile,
        watermarkImage: wmFile,
        watermarkSize: wmSize
      });
      setProcessedFile(result);
    } catch (error) {
      console.error('Watermark error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const positions = [
    'top-left', 'top-center', 'top-right',
    'center-left', 'center', 'center-right',
    'bottom-left', 'bottom-center', 'bottom-right'
  ];

  const clear = () => {
    setFile(null);
    setImageSrc(null);
    setProcessedFile(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Add Watermark to Image Free — PixCraft"
        description="Add text or image watermark to your photos online. Free watermark tool, no signup needed."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Watermark Image</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Protect your images with a text or logo watermark. Customize position, size, and opacity. 
          Works 100% in your browser.
        </p>
      </div>

      <AdBanner slot="watermark-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Preview */}
        <div className="lg:col-span-2 space-y-8">
          {!imageSrc ? (
            <DropZone onFilesSelected={handleFileSelected} multiple={false} />
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 soft-shadow flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 px-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {processedFile ? 'Result' : 'Preview'}
                  </span>
                  <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="relative w-full min-h-[400px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-50 flex items-center justify-center p-4">
                  <img 
                    src={processedFile ? processedFile.url : imageSrc} 
                    alt="Watermark preview" 
                    className="max-w-full max-h-[600px] object-contain shadow-xl rounded-lg"
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3">
                <LayoutGrid className="w-5 h-5 text-primary shrink-0" />
                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                  Click <strong>Apply Watermark</strong> to see the changes. We use a high-quality rendering engine to ensure your watermark looks crisp.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Controls */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Watermark Settings</h3>
            
            <div className="space-y-6">
              {/* Type Toggle */}
              <div className="flex p-1 bg-gray-100 rounded-xl">
                <button 
                  onClick={() => setWmType('text')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${wmType === 'text' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Type className="w-4 h-4" /> Text
                </button>
                <button 
                  onClick={() => setWmType('image')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${wmType === 'image' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <ImageIcon className="w-4 h-4" /> Image
                </button>
              </div>

              {wmType === 'text' ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Watermark Text</label>
                    <input 
                      type="text" 
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                    />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Size</label>
                      <input 
                        type="number" 
                        value={fontSize}
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Color</label>
                      <input 
                        type="color" 
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="h-[46px] w-16 p-1 bg-gray-50 border border-gray-100 rounded-xl cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="text-xs font-bold text-gray-400 uppercase mb-1.5 block">Upload Logo (PNG)</label>
                  {!wmFile ? (
                    <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <input 
                        type="file" 
                        accept="image/png"
                        onChange={(e) => handleWmFileSelected(e.target.files)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <ImageIcon className="w-6 h-6 text-gray-400 mb-2" />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">Select PNG Logo</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-xl">
                      <div className="flex items-center gap-3 truncate">
                        <img src={URL.createObjectURL(wmFile)} alt="wm" className="w-8 h-8 rounded object-contain bg-white" />
                        <span className="text-xs font-bold text-blue-700 truncate">{wmFile.name}</span>
                      </div>
                      <button onClick={() => setWmFile(null)} className="text-blue-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  )}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">Logo Size</label>
                      <span className="text-primary font-bold text-xs">{wmSize}%</span>
                    </div>
                    <input 
                      type="range" min="5" max="100" value={wmSize}
                      onChange={(e) => setWmSize(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Opacity</label>
                  <span className="text-primary font-bold text-xs">{opacity}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={opacity}
                  onChange={(e) => setOpacity(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-4 block">Position</label>
                <div className="grid grid-cols-3 gap-2 max-w-[150px] mx-auto">
                  {positions.map(pos => (
                    <button
                      key={pos}
                      onClick={() => { setPosition(pos); setTile(false); }}
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all ${position === pos && !tile ? 'bg-primary border-primary text-white shadow-lg shadow-blue-100' : 'bg-white border-gray-100 text-gray-300 hover:border-gray-200'}`}
                      title={pos}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setTile(!tile)}
                  className={`w-full mt-4 py-3 border rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${tile ? 'bg-primary border-primary text-white shadow-lg' : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'}`}
                >
                  <Grid3X3 className="w-4 h-4" /> Tile Watermark
                </button>
              </div>

              <div className="pt-6 border-t border-gray-50 space-y-4">
                <button
                  onClick={applyWatermark}
                  disabled={!imageSrc || (wmType === 'image' && !wmFile) || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Apply Watermark'}
                </button>

                {processedFile && (
                  <a
                    href={processedFile.url}
                    download={`watermarked-${file?.name || 'image.jpg'}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Image
                  </a>
                )}
              </div>
            </div>
          </div>
          <AdBanner slot="watermark-side" format="rectangle" />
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
            <h4 className="font-bold text-gray-900 mb-3">Can I add my own logo?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes! Switch to "Image" mode and upload your PNG logo. We recommend using a transparent PNG for the best results.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">What is the "Tile" option?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Tiling repeats your watermark across the entire image. This makes it much harder for someone to remove the watermark by cropping or editing.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Does this work for batch processing?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Currently, the watermark tool processes one image at a time to give you full control over the placement and look of each watermark.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Are my images saved on your server?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Never. PixCraft is a client-side tool. Your images and your watermarks remain entirely on your device throughout the whole process.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="watermark-bottom" format="horizontal" />
    </div>
  );
};

export default WatermarkPage;
