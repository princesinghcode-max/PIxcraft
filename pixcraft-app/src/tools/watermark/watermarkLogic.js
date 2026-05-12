/**
 * Adds a watermark to an image using the Canvas API
 * @param {File|string} source - Original image
 * @param {object} options - Watermark options
 * @returns {Promise<{blob: Blob, url: string}>}
 */
export const addWatermark = (source, options) => {
  const { 
    type, // 'text' or 'image'
    text, 
    fontSize, 
    color, 
    opacity, 
    position, // 'top-left', 'center', etc.
    tile, 
    watermarkImage, // File or string
    watermarkSize // percentage for image watermark
  } = options;

  return new Promise((resolve, reject) => {
    const loadImage = (src) => {
      return new Promise((res, rej) => {
        const img = new Image();
        if (src instanceof File) {
          const reader = new FileReader();
          reader.readAsDataURL(src);
          reader.onload = (e) => {
            img.src = e.target.result;
            img.onload = () => res(img);
          };
          reader.onerror = rej;
        } else {
          img.src = src;
          img.onload = () => res(img);
          img.onerror = rej;
        }
      });
    };

    Promise.all([
      loadImage(source),
      type === 'image' ? loadImage(watermarkImage) : Promise.resolve(null)
    ]).then(([mainImg, markImg]) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = mainImg.width;
      canvas.height = mainImg.height;

      ctx.drawImage(mainImg, 0, 0);

      ctx.globalAlpha = opacity / 100;

      if (type === 'text') {
        ctx.font = `${fontSize}px Arial`;
        ctx.fillStyle = color;
        const metrics = ctx.measureText(text);
        const textWidth = metrics.width;
        const textHeight = fontSize;

        const { x, y } = getPosition(position, canvas.width, canvas.height, textWidth, textHeight);

        if (tile) {
          const gap = fontSize * 2;
          for (let tx = 0; tx < canvas.width; tx += textWidth + gap) {
            for (let ty = fontSize; ty < canvas.height; ty += textHeight + gap) {
              ctx.fillText(text, tx, ty);
            }
          }
        } else {
          ctx.fillText(text, x, y + fontSize); // y + fontSize because fillText y is baseline
        }
      } else if (type === 'image' && markImg) {
        const w = (mainImg.width * watermarkSize) / 100;
        const h = (markImg.height / markImg.width) * w;

        const { x, y } = getPosition(position, canvas.width, canvas.height, w, h);

        if (tile) {
          const gap = w * 0.5;
          for (let tx = 0; tx < canvas.width; tx += w + gap) {
            for (let ty = 0; ty < canvas.height; ty += h + gap) {
              ctx.drawImage(markImg, tx, ty, w, h);
            }
          }
        } else {
          ctx.drawImage(markImg, x, y, w, h);
        }
      }

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        resolve({ blob, url });
      }, 'image/jpeg', 0.95);
    }).catch(reject);
  });
};

const getPosition = (pos, canvasW, canvasH, itemW, itemH) => {
  const margin = 20;
  switch (pos) {
    case 'top-left': return { x: margin, y: margin };
    case 'top-center': return { x: (canvasW - itemW) / 2, y: margin };
    case 'top-right': return { x: canvasW - itemW - margin, y: margin };
    case 'center-left': return { x: margin, y: (canvasH - itemH) / 2 };
    case 'center': return { x: (canvasW - itemW) / 2, y: (canvasH - itemH) / 2 };
    case 'center-right': return { x: canvasW - itemW - margin, y: (canvasH - itemH) / 2 };
    case 'bottom-left': return { x: margin, y: canvasH - itemH - margin };
    case 'bottom-center': return { x: (canvasW - itemW) / 2, y: canvasH - itemH - margin };
    case 'bottom-right': return { x: canvasW - itemW - margin, y: canvasH - itemH - margin };
    default: return { x: (canvasW - itemW) / 2, y: (canvasH - itemH) / 2 };
  }
};
