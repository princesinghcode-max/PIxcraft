/**
 * Crops an image using the Canvas API
 * @param {File|HTMLImageElement} source - The image to crop
 * @param {object} area - Crop area {x, y, width, height}
 * @param {string} format - Output format
 * @returns {Promise<{blob: Blob, url: string}>}
 */
export const cropImage = (source, area, format = 'image/jpeg') => {
  return new Promise((resolve, reject) => {
    const process = (img) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = area.width;
      canvas.height = area.height;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.drawImage(
        img,
        area.x, area.y, area.width, area.height,
        0, 0, area.width, area.height
      );

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Canvas toBlob failed'));
            return;
          }
          const url = URL.createObjectURL(blob);
          resolve({ blob, url });
        },
        format,
        0.95
      );
    };

    if (source instanceof File) {
      const reader = new FileReader();
      reader.readAsDataURL(source);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => process(img);
        img.onerror = reject;
      };
      reader.onerror = reject;
    } else {
      process(source);
    }
  });
};
