/**
 * Generates a meme using the Canvas API
 * @param {File|string} source - Image source
 * @param {object} options - Meme options
 * @returns {Promise<{blob: Blob, url: string}>}
 */
export const generateMeme = (source, options) => {
  const { 
    topText, 
    bottomText, 
    fontSize, 
    textColor, 
    strokeColor, 
    showStroke,
    fontFamily 
  } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const process = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const computedFontSize = (fontSize / 100) * (canvas.width / 10);
      ctx.font = `bold ${computedFontSize}px ${fontFamily}`;
      ctx.fillStyle = textColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = computedFontSize / 15;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      const drawText = (text, x, y, isBottom = false) => {
        const lines = text.split('\n');
        lines.forEach((line, i) => {
          const lineY = isBottom 
            ? y - (lines.length - 1 - i) * computedFontSize * 1.2
            : y + i * computedFontSize * 1.2;
          
          if (showStroke) ctx.strokeText(line.toUpperCase(), x, lineY);
          ctx.fillText(line.toUpperCase(), x, lineY);
        });
      };

      // Top text
      drawText(topText, canvas.width / 2, canvas.height * 0.05);

      // Bottom text
      ctx.textBaseline = 'bottom';
      drawText(bottomText, canvas.width / 2, canvas.height * 0.95, true);

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        resolve({ blob, url });
      }, 'image/jpeg', 0.92);
    };

    if (source instanceof File) {
      const reader = new FileReader();
      reader.readAsDataURL(source);
      reader.onload = (e) => {
        img.src = e.target.result;
        img.onload = process;
      };
      reader.onerror = reject;
    } else {
      img.src = source;
      img.crossOrigin = 'anonymous'; // For template URLs
      img.onload = process;
      img.onerror = reject;
    }
  });
};

export const MEME_TEMPLATES = [
  { id: 'drake', name: 'Drake Hotline Bling', url: 'https://i.imgflip.com/30b1gx.jpg' },
  { id: 'distracted', name: 'Distracted Boyfriend', url: 'https://i.imgflip.com/1ur9b0.jpg' },
  { id: 'fine', name: 'This is Fine', url: 'https://i.imgflip.com/39tko1.jpg' },
  { id: 'buttons', name: 'Two Buttons', url: 'https://i.imgflip.com/1g8my4.jpg' },
  { id: 'mind', name: 'Change My Mind', url: 'https://i.imgflip.com/24y43o.jpg' },
  { id: 'gru', name: 'Gru\'s Plan', url: 'https://i.imgflip.com/26amls.jpg' },
  { id: 'woman-cat', name: 'Woman Yelling at Cat', url: 'https://i.imgflip.com/345v97.jpg' },
  { id: 'surprised-pikachu', name: 'Surprised Pikachu', url: 'https://i.imgflip.com/2k6936.jpg' },
  { id: 'brain', name: 'Expanding Brain', url: 'https://i.imgflip.com/1jwhww.jpg' },
  { id: 'clown', name: 'Clown Applying Makeup', url: 'https://i.imgflip.com/386684.jpg' },
];
