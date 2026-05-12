import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Download, RefreshCw, Trash2, Crop as CropIcon, ArrowRight, HelpCircle, Maximize } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { cropImage } from './cropLogic';

const CropPage = () => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(null);

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleFileSelected = (files) => {
    const selectedFile = files[0];
    setFile(selectedFile);
    const reader = new FileReader();
    reader.addEventListener('load', () => setImageSrc(reader.result));
    reader.readAsDataURL(selectedFile);
    setProcessedFile(null);
  };

  const handleCrop = async () => {
    setIsProcessing(true);
    try {
      const result = await cropImage(imageSrc, croppedAreaPixels);
      setProcessedFile(result);
    } catch (error) {
      console.error('Crop error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setImageSrc(null);
    setProcessedFile(null);
  };

  const aspectRatios = [
    { label: 'Free', value: undefined },
    { label: '1:1', value: 1 },
    { label: '4:3', value: 4 / 3 },
    { label: '16:9', value: 16 / 9 },
    { label: '3:2', value: 3 / 2 },
    { label: '9:16', value: 9 / 16 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Crop Image Online Free — PixCraft"
        description="Crop images online for free. Select any area or use preset aspect ratios like 1:1, 16:9, 4:3."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Crop Image</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Cut out the parts of your image you don't need. Use our presets for social media 
          or select a custom area. Fast, free, and private.
        </p>
      </div>

      <AdBanner slot="crop-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Editor */}
        <div className="lg:col-span-2 space-y-8">
          {!imageSrc ? (
            <DropZone onFilesSelected={handleFileSelected} multiple={false} />
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 soft-shadow flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 px-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {processedFile ? 'Result' : 'Drag to Crop'}
                  </span>
                  <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="relative w-full h-[500px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-50">
                  {processedFile ? (
                    <div className="w-full h-full flex items-center justify-center p-4">
                      <img 
                        src={processedFile.url} 
                        alt="Cropped" 
                        className="max-w-full max-h-full object-contain shadow-lg rounded-lg" 
                      />
                    </div>
                  ) : (
                    <Cropper
                      image={imageSrc}
                      crop={crop}
                      zoom={zoom}
                      aspect={aspect}
                      onCropChange={setCrop}
                      onCropComplete={onCropComplete}
                      onZoomChange={setZoom}
                      style={{
                        containerStyle: { borderRadius: '1rem' }
                      }}
                    />
                  )}
                  {isProcessing && (
                    <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                    </div>
                  )}
                </div>

                {!processedFile && (
                  <div className="w-full mt-6 px-4">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">Zoom</label>
                      <span className="text-primary font-bold text-sm">{Math.round(zoom * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.1}
                      aria-labelledby="Zoom"
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Controls */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Crop Settings</h3>
            
            <div className="space-y-8">
              {!processedFile ? (
                <>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-4 block">Aspect Ratio</label>
                    <div className="grid grid-cols-3 gap-3">
                      {aspectRatios.map((ratio) => (
                        <button
                          key={ratio.label}
                          onClick={() => setAspect(ratio.value)}
                          className={`
                            py-3 rounded-xl text-sm font-bold border transition-all
                            ${aspect === ratio.value 
                              ? 'bg-primary text-white border-primary shadow-md shadow-blue-100' 
                              : 'bg-white text-gray-600 border-gray-100 hover:border-gray-300'}
                          `}
                        >
                          {ratio.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleCrop}
                    disabled={!imageSrc || isProcessing}
                    className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                  >
                    {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><CropIcon className="w-5 h-5" /> Apply Crop</>}
                  </button>
                </>
              ) : (
                <div className="space-y-4">
                  <a
                    href={processedFile.url}
                    download={`cropped-${file?.name || 'image.jpg'}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Image
                  </a>
                  <button
                    onClick={() => setProcessedFile(null)}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Crop Again
                  </button>
                  <button
                    onClick={clear}
                    className="w-full py-4 bg-gray-50 text-gray-400 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-all flex items-center justify-center"
                  >
                    Choose Different Image
                  </button>
                </div>
              )}
            </div>
          </div>
          <AdBanner slot="crop-side" format="rectangle" />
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
            <h4 className="font-bold text-gray-900 mb-3">Which aspect ratio should I use?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Use 1:1 for Instagram posts, 16:9 for YouTube thumbnails or Twitter, and 9:16 for TikTok/Instagram Stories. "Free" lets you choose any shape.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Can I zoom in while cropping?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes! Use the zoom slider or your mouse wheel (pinch on mobile) to zoom in on specific parts of your image before applying the crop.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Will my cropped image be lower quality?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              PixCraft uses high-quality canvas rendering. While cropping removes pixels, the remaining area will be as sharp as the original file.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is it really free?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes, 100% free forever. No signups, no watermarks on your results, and no hidden costs.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="crop-bottom" format="horizontal" />
    </div>
  );
};

export default CropPage;
