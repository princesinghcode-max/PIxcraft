/**
 * Converts an image format using the Canvas API
 * @param {File} file - Original file
 * @param {string} targetFormat - Mime type (image/jpeg, image/png, image/webp)
 * @param {number} quality - Quality for JPG/WebP
 * @returns {Promise<{blob: Blob, url: string, name: string, size: number}>}
 */
export const convertImage = (file, targetFormat, quality = 0.92) => {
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

        // For PNG to JPG conversion, fill with white background
        if (targetFormat === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Canvas toBlob failed'));
              return;
            }
            const url = URL.createObjectURL(blob);
            const originalName = file.name.substring(0, file.name.lastIndexOf('.'));
            const ext = targetFormat.split('/')[1];
            resolve({
              blob,
              url,
              name: `${originalName}.${ext}`,
              size: blob.size
            });
          },
          targetFormat,
          quality
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};
