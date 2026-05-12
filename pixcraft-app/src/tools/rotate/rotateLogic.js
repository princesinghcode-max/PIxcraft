/**
 * Rotates or flips an image using the Canvas API
 * @param {File|string} source - Image source
 * @param {number} rotation - Rotation in degrees
 * @param {boolean} flipH - Flip horizontally
 * @param {boolean} flipV - Flip vertically
 * @param {string} format - Output format
 * @returns {Promise<{blob: Blob, url: string}>}
 */
export const rotateFlipImage = (source, rotation, flipH, flipV, format = 'image/jpeg') => {
  return new Promise((resolve, reject) => {
    const process = (img) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // Determine canvas dimensions based on rotation
      const is90Step = (rotation / 90) % 2 !== 0;
      const canvasWidth = is90Step ? img.height : img.width;
      const canvasHeight = is90Step ? img.width : img.height;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      ctx.save();
      
      // Move to center of canvas
      ctx.translate(canvasWidth / 2, canvasHeight / 2);
      
      // Apply rotation
      ctx.rotate((rotation * Math.PI) / 180);
      
      // Apply flips
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      
      // Draw image centered
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      
      ctx.restore();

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
    } else if (typeof source === 'string') {
      const img = new Image();
      img.src = source;
      img.onload = () => process(img);
      img.onerror = reject;
    }
  });
};
