// Cloudflare Pages Function: GET /api/download-photo
// Proxy for downloading photos with proper CORS headers

interface Env {
  PHOTOGRAPHY: R2Bucket;
}

// Same image types the client-photos listing accepts.
const IMAGE_KEY = /\.(jpe?g|png|gif|webp|avif|tiff|bmp)$/i;

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const key = url.searchParams.get('key');

  if (!key) {
    return new Response(JSON.stringify({ error: 'Key parameter required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Only client photos are downloaded through here (the Time page), so don't serve
  // anything else from the bucket.
  if (!key.startsWith('OnlyClient/') || key.includes('..') || !IMAGE_KEY.test(key)) {
    return new Response(JSON.stringify({ error: 'Photo not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // The name goes into a header, so keep it to a plain file name: no quotes, slashes or
  // control characters. A non-ASCII original (e.g. Chinese) is kept via filename*.
  const rawName = (url.searchParams.get('filename') ?? '').split(/[\\/]/).pop() ?? '';
  // eslint-disable-next-line no-control-regex
  const UNSAFE_IN_NAME = /[\x00-\x1F\x7F"]/g;
  const cleanName = rawName.replace(UNSAFE_IN_NAME, '').trim().slice(0, 150) || 'photo.jpg';
  const asciiName = cleanName.replace(/[^\x20-\x7E]/g, '_');
  const disposition = `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(cleanName)}`;

  try {
    // Fetch the object from R2
    const object = await context.env.PHOTOGRAPHY.get(key);

    if (!object) {
      return new Response(JSON.stringify({ error: 'Photo not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get the content type from the object or default to image/jpeg
    const contentType = object.httpMetadata?.contentType || 'image/jpeg';

    // Return the file with download headers
    return new Response(object.body, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': disposition,
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Download error:', error);
    return new Response(JSON.stringify({ error: 'Failed to download photo' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
