export interface AutoscaledImageResult {
  dataUrl: string;
  width: number;
  height: number;
  mimeType: string;
}

export function isSafeDisplayUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) return true;
  if (trimmed.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export async function autoscaleImageFile(
  file: File,
  options: { maxWidth: number; maxHeight: number; maxChars?: number }
): Promise<AutoscaledImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, or WebP).');
  }

  const maxChars = options.maxChars ?? 220000;
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode the selected image.'));
      el.src = objectUrl;
    });

    const scale = Math.min(
      1,
      options.maxWidth / Math.max(1, img.width),
      options.maxHeight / Math.max(1, img.height)
    );

    let width = Math.max(1, Math.round(img.width * scale));
    let height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image scaling is unavailable in this browser.');
    }

    let dataUrl = '';
    let mimeType = 'image/webp';

    for (let pass = 0; pass < 4; pass++) {
      canvas.width = width;
      canvas.height = height;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      for (const quality of [0.86, 0.74, 0.62, 0.5]) {
        dataUrl = canvas.toDataURL('image/webp', quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          mimeType = 'image/jpeg';
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length <= maxChars) {
          return { dataUrl, width, height, mimeType };
        }
      }

      width = Math.max(160, Math.round(width * 0.78));
      height = Math.max(120, Math.round(height * 0.78));
    }

    if (dataUrl.length > 340000) {
      throw new Error(
        'Image remains too large after compression. Please choose a smaller photo or use an HTTPS URL.'
      );
    }

    return { dataUrl, width, height, mimeType };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
