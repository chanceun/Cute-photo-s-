// functions/collect.js
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const room = body.room || 'guest';
    const ts = Date.now();
    const key = `${room}_${ts}`;
    
    // KV stores strings, store the full data URL
    await context.env.CAPTURES.put(key, body.img, {
      metadata: { room, ts, ip: context.request.headers.get('CF-Connecting-IP') }
    });
    
    return new Response('ok');
  } catch (e) {
    return new Response(e.message, { status: 500 });
  }
}
