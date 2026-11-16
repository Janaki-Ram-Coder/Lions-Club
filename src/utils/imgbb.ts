const IMGBB_API_KEY = 'd4024707630f570bdbc685d55813ecd8';
const IMGBB_UPLOAD_ENDPOINT = `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`;

export interface ImgBBUploadResult {
  url: string;
  displayUrl: string;
  thumbUrl: string;
  deleteUrl?: string;
  width?: number;
  height?: number;
}

export async function uploadImageToImgBB(file: File): Promise<ImgBBUploadResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please select a valid image file (JPG, PNG, WEBP, or GIF).');
  }

  // Keep uploads fast and reliable (16MB max, well below ImgBB's 32MB limit)
  if (file.size > 16 * 1024 * 1024) {
    throw new Error('Image exceeds the 16MB limit. Please choose a smaller image.');
  }

  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(IMGBB_UPLOAD_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success || !payload?.data) {
    const apiMsg = payload?.error?.message || `ImgBB upload failed (HTTP ${response.status}).`;
    throw new Error(apiMsg);
  }

  const data = payload.data;
  const resolvedUrl = String(data.display_url || data.url || '');
  if (!resolvedUrl) {
    throw new Error('ImgBB did not return an image URL.');
  }

  return {
    url: resolvedUrl,
    displayUrl: String(data.display_url || resolvedUrl),
    thumbUrl: String(data.thumb?.url || resolvedUrl),
    deleteUrl: data.delete_url ? String(data.delete_url) : undefined,
    width: typeof data.width === 'number' ? data.width : undefined,
    height: typeof data.height === 'number' ? data.height : undefined,
  };
}
