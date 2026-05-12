/**
 * Resizes an image using the Canvas API
 * @param {File} file - The image file to resize
 * @param {number} width - New width
 * @param {number} height - New height
 * @param {string} format - Output format (image/jpeg, image/png, image/webp)
 * @returns {Promise<{blob: Blob, url: string, name: string}>}
 */
export const resizeImage = (file, width, height, format = 'image/jpeg') => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = width;
        canvas.height = height;

        // Use better image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        ctx.drawImage(img, 0, 0, width, height);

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
              name: file.name
            });
          },
          format,
          0.92
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Gets image dimensions
 * @param {File} file 
 * @returns {Promise<{width: number, height: number}>}
 */
export const getImageDimensions = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};
