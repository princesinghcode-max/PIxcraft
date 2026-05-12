import React, { useCallback, useState } from 'react';
import { Upload, FileWarning, Image as ImageIcon } from 'lucide-react';

const DropZone = ({ 
  onFilesSelected, 
  accept = "image/*", 
  multiple = true, 
  maxSizeMB = 10 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);

  const validateFiles = (files) => {
    const validFiles = [];
    let errorMessage = null;

    for (const file of files) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        errorMessage = `File "${file.name}" is too large. Max size is ${maxSizeMB}MB.`;
        continue;
      }
      if (!file.type.startsWith('image/')) {
        errorMessage = `File "${file.name}" is not an image.`;
        continue;
      }
      validFiles.push(file);
    }

    if (errorMessage) setError(errorMessage);
    else setError(null);

    return validFiles;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const validFiles = validateFiles(files);
    if (validFiles.length > 0) {
      onFilesSelected(multiple ? validFiles : [validFiles[0]]);
    }
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = validateFiles(files);
    if (validFiles.length > 0) {
      onFilesSelected(multiple ? validFiles : [validFiles[0]]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative group cursor-pointer
          border-3 border-dashed rounded-3xl p-12
          flex flex-col items-center justify-center
          transition-all duration-300
          ${isDragging 
            ? 'border-primary bg-blue-50/50 scale-[0.99]' 
            : 'border-gray-200 bg-gray-50/30 hover:bg-gray-50 hover:border-gray-300'}
        `}
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className={`
          p-6 rounded-2xl mb-6 transition-colors duration-300
          ${isDragging ? 'bg-primary text-white' : 'bg-white text-gray-400 group-hover:text-primary'}
          soft-shadow
        `}>
          <Upload className="w-10 h-10" />
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {isDragging ? 'Drop to upload' : 'Select or drag images here'}
        </h3>
        <p className="text-gray-500 text-sm text-center max-w-xs">
          Supports JPG, PNG, WebP and GIF. <br />
          Max file size {maxSizeMB}MB.
        </p>

        <div className="mt-8 flex gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
          <span className="flex items-center gap-1.5"><ImageIcon className="w-3.5 h-3.5" /> Client-Side</span>
          <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Private</span>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
          <FileWarning className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
};

// Simple Shield icon for the component
const Shield = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);

export default DropZone;
