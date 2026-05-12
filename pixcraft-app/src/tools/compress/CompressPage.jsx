import React, { useState, useCallback } from 'react';
import { Download, RefreshCw, Trash2, CheckCircle, ArrowRight, Info, HelpCircle } from 'lucide-react';
import JSZip from 'jszip';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { compressImage, formatSize } from './compressLogic';

const CompressPage = () => {
  const [files, setFiles] = useState([]);
  const [quality, setQuality] = useState(80);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFiles, setProcessedFiles] = useState([]);

  const handleFilesSelected = (newFiles) => {
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setFiles([]);
    setProcessedFiles([]);
  };

  const handleCompress = async () => {
    setIsProcessing(true);
    try {
      const results = await Promise.all(
        files.map(file => compressImage(file, quality / 100))
      );
      setProcessedFiles(results);
    } catch (error) {
      console.error('Compression error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAll = async () => {
    if (processedFiles.length === 1) {
      const link = document.createElement('a');
      link.href = processedFiles[0].url;
      link.download = `compressed-${processedFiles[0].name}`;
      link.click();
      return;
    }

    const zip = new JSZip();
    processedFiles.forEach((file) => {
      zip.file(`compressed-${file.name}`, file.blob);
    });

    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pixcraft-compressed-images.zip';
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Compress Image Online Free — PixCraft"
        description="Compress JPG, PNG, and WebP images online for free. No upload limit. Reduce file size without losing quality."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Compress Image</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Reduce image file size without losing quality. Our tool supports JPG, PNG, and WebP formats. 
          Everything happens in your browser, so your files are 100% safe.
        </p>
      </div>

      <AdBanner slot="compress-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Upload & Controls */}
        <div className="lg:col-span-2 space-y-8">
          {files.length === 0 ? (
            <DropZone onFilesSelected={handleFilesSelected} multiple={true} />
          ) : (
            <div className="bg-white border border-gray-100 rounded-3xl soft-shadow overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                    {files.length}
                  </span>
                  <span className="font-bold text-gray-900">Images Selected</span>
                </div>
                <button 
                  onClick={clearAll}
                  className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1.5 text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" /> Clear All
                </button>
              </div>
              
              <div className="max-h-[400px] overflow-y-auto">
                {files.map((file, idx) => {
                  const processed = processedFiles[idx];
                  return (
                    <div key={idx} className="p-4 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-4 truncate">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
                          {file.type.startsWith('image/') && (
                            <img 
                              src={URL.createObjectURL(file)} 
                              alt="preview" 
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="truncate">
                          <div className="text-sm font-bold text-gray-900 truncate">{file.name}</div>
                          <div className="text-xs text-gray-400 font-medium">{formatSize(file.size)}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {processed && (
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <div className="text-sm font-bold text-success">{formatSize(processed.compressedSize)}</div>
                              <div className="text-[10px] font-bold text-success bg-green-50 px-1.5 py-0.5 rounded uppercase">
                                -{Math.round((1 - processed.compressedSize / processed.originalSize) * 100)}%
                              </div>
                            </div>
                            <CheckCircle className="w-5 h-5 text-success" />
                          </div>
                        )}
                        {!processed && (
                          <button 
                            onClick={() => removeFile(idx)}
                            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {processedFiles.length === 0 && (
                <div className="p-6 bg-white flex justify-center">
                  <button
                    onClick={() => document.querySelector('input[type="file"]').click()}
                    className="text-sm font-bold text-primary hover:underline flex items-center gap-2"
                  >
                    + Add More Images
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Settings & Actions */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              Compression Settings
            </h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-bold text-gray-700">Image Quality</label>
                  <span className="bg-blue-50 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                    {quality}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                  <span>Smaller File</span>
                  <span>Better Quality</span>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-2xl flex gap-3">
                <Info className="w-5 h-5 text-primary shrink-0" />
                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                  Higher quality means larger file size. 80% is usually the perfect balance between quality and size.
                </p>
              </div>

              {processedFiles.length === 0 ? (
                <button
                  onClick={handleCompress}
                  disabled={files.length === 0 || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Compressing...
                    </>
                  ) : (
                    <>
                      Compress Now <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={downloadAll}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download All {processedFiles.length > 1 ? `(${processedFiles.length})` : ''}
                  </button>
                  <button
                    onClick={clearAll}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Start Over
                  </button>
                </div>
              )}
            </div>
          </div>

          <AdBanner slot="compress-side" format="rectangle" />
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
            <h4 className="font-bold text-gray-900 mb-3">What image formats can I compress?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              PixCraft supports compressing JPG, PNG, and WebP images. These are the most common formats used on the web.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is there a file size limit?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              You can upload images up to 10MB each. There is no limit on the number of images you can compress in one go.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Does compressing reduce image quality?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Compression reduces file size by optimizing data. At 80% quality, the difference is usually invisible to the naked eye while saving up to 70% in file size.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Are my images uploaded to a server?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              No! PixCraft processes everything locally in your browser using the Canvas API. Your images never leave your computer.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="compress-bottom" format="horizontal" />
    </div>
  );
};

export default CompressPage;
