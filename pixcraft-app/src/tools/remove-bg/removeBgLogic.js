/**
 * Background Removal Logic with Fallback
 * Primary: remove.bg
 * Fallback: Cloudinary unsigned upload
 */

const REMOVE_BG_API_KEY = import.meta.env.VITE_REMOVE_BG_API_KEY || 'sUoNf4ZDPYSnaGKQoP6GBWBd';
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'db1w2mcqi';
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default';

const STORAGE_KEY_API_STATUS = 'pixcraft_bg_api_status';

const getApiStatus = () => {
  const status = localStorage.getItem(STORAGE_KEY_API_STATUS);
  if (!status) return { current: 'primary', lastFailure: null };

  const parsed = JSON.parse(status);
  const now = Date.now();

  // Reset to primary after 24 hours
  if (parsed.current === 'fallback') {
    const oneDay = 24 * 60 * 60 * 1000;
    if (now - parsed.lastFailure > oneDay) {
      return { current: 'primary', lastFailure: null };
    }
  }

  return parsed;
};

const setApiStatus = (current, lastFailure = null) => {
  localStorage.setItem(STORAGE_KEY_API_STATUS, JSON.stringify({ current, lastFailure }));
};

const hasRemoveBgConfig = () => {
  return Boolean(REMOVE_BG_API_KEY || (CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET));
};

const ensureConfig = () => {
  if (!hasRemoveBgConfig()) {
    throw new Error('NO_API_CONFIG');
  }
};

const removeBgPrimary = async (formData) => {
  if (!REMOVE_BG_API_KEY) {
    throw new Error('NO_PRIMARY_API_KEY');
  }

  const response = await fetch('https://api.remove.bg/v1.0/removebg', {
    method: 'POST',
    headers: { 'X-Api-Key': REMOVE_BG_API_KEY },
    body: formData,
  });

  if (response.status === 402 || response.status === 429) {
    throw new Error('LIMIT_REACHED');
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    console.error('remove.bg error', data);
    throw new Error('API_ERROR');
  }

  return response.blob();
};

const removeBgFallback = async (file) => {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error('NO_FALLBACK_CONFIG');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  formData.append('background_removal', 'cloudinary_ai');

  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    console.error('Cloudinary Error:', errorData);
    throw new Error('FALLBACK_FAILED');
  }

  const data = await response.json();
  const blobResponse = await fetch(data.secure_url);
  return blobResponse.blob();
};

export const removeBackground = async (file) => {
  ensureConfig();
  const status = getApiStatus();
  const formData = new FormData();
  formData.append('image_file', file);
  formData.append('size', 'auto');

  if (status.current === 'primary') {
    try {
      const blob = await removeBgPrimary(formData);
      return { blob, url: URL.createObjectURL(blob) };
    } catch (error) {
      if (error.message === 'LIMIT_REACHED') {
        setApiStatus('fallback', Date.now());
        if (CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET) {
          const blob = await removeBgFallback(file);
          return { blob, url: URL.createObjectURL(blob) };
        }
      }
      throw error;
    }
  }

  try {
    const blob = await removeBgFallback(file);
    return { blob, url: URL.createObjectURL(blob) };
  } catch (error) {
    // If fallback fails, try primary again next time
    setApiStatus('primary');
    throw error;
  }
};
