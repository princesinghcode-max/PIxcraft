/**
 * Compresses an image using the Canvas API
 * @param {File} file - The image file to compress
 * @param {number} quality - Compression quality (0 to 1)
 * @returns {Promise<{blob: Blob, url: string, originalSize: number, compressedSize: number}>}
 */
export const compressImage = (file, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);

        // Determine the mime type. If it's not a standard format, default to image/jpeg
        let mimeType = file.type;
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
          mimeType = 'image/jpeg';
        }

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Canvas toBlob failed'));
              return;
            }
            const url = URL.createObjectURL(blob);
            resolve({
              blob,
              url,
              originalSize: file.size,
              compressedSize: blob.size,
              name: file.name
            });
          },
          mimeType,
          quality
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

export const formatSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
