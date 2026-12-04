// functions/view.js
export async function onRequestGet(context) {
  const key = new URL(context.request.url).searchParams.get('k');
  if (!key) return new Response('missing key', { status: 400 });
  
  const img = await context.env.CAPTURES.get(key);
  if (!img) return new Response('not found', { status: 404 });
  
  // Data URL: "data:image/jpeg;base64,..."
  const [meta, b64] = img.split(',');
  const mime = meta.match(/:(.*?);/)[1];
  const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  
  return new Response(bin, {
    headers: { 'Content-Type': mime, 'Cache-Control': 'no-store' }
  });
}
