// Local only. Real HTTP handler + PostgREST + PostgreSQL, synthetic authentication
// and a memory-backed Storage HTTP adapter with real object policy checks.
import { apply } from '../../supabase/functions/apply-vacancy/handler.ts';

const key = Deno.env.get('PGRST_JWT_SECRET')!;
const admin = 'aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa';
const other = 'bbbbbbbb-bbbb-4bbb-bbbb-bbbbbbbbbbbb';
const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const storage = new Map<string, Uint8Array<ArrayBuffer>>();
async function login(email: string) {
  const sub = email === 'admin@example.org' ? admin : other;
  const enc = (obj: object) =>
    btoa(JSON.stringify(obj)).replaceAll('=', '').replaceAll('/', '_').replaceAll('+', '-');
  const unsigned =
    enc({ alg: 'HS256', typ: 'JWT' }) +
    '.' +
    enc({ role: 'authenticated', sub, exp: Math.floor(Date.now() / 1000) + 3600 });
  const encoder = new TextEncoder();
  const signingKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', signingKey, encoder.encode(unsigned));
  const token =
    unsigned +
    '.' +
    btoa(String.fromCharCode(...new Uint8Array(mac)))
      .replaceAll('=', '')
      .replaceAll('/', '_')
      .replaceAll('+', '-');
  return {
    access_token: token,
    token_type: 'bearer',
    refresh_token: 'local-only',
    expires_in: 3600,
    user: { id: sub, email, role: 'authenticated' },
  };
}
const session = await login('admin@example.org');
const unauthorized = await login('other@example.org');
const sql = (text: string) => {
  const p = new Deno.Command('psql', { args: ['-XAtq', '-v', 'ON_ERROR_STOP=1', '-c', text] }).outputSync();
  if (p.code) throw Error(new TextDecoder().decode(p.stderr));
  return new TextDecoder().decode(p.stdout).trim();
};
let failNext = false;
async function route(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname;
  if (req.method === 'OPTIONS') return new Response(null);
  if (path === '/auth/v1/token')
    return Response.json((await req.json()).email === session.user.email ? session : unauthorized);
  if (path === '/auth/v1/logout') return new Response(null, { status: 204 });
  if (path === '/auth/v1/user') return Response.json(session.user);
  const token = req.headers.get('Authorization')?.slice(7);
  if (path.startsWith('/rest/v1/')) {
    const headers = new Headers(req.headers);
    if (token === 'local-anon') headers.delete('Authorization');
    headers.delete('host');
    headers.delete('content-length');
    return fetch('http://127.0.0.1:56270' + path.slice(8) + url.search, {
      headers,
      method: req.method,
      body: req.body && (await req.arrayBuffer()),
    });
  }
  if (path === '/fail-next-upload' && req.method === 'POST') {
    failNext = true;
    return new Response('ok');
  }
  if (path.startsWith('/storage/v1/object/career-cvs')) {
    const object = req.method === 'DELETE' ? (await req.json()).prefixes[0] : path.split('career-cvs/')[1];
    if (!/^[a-f0-9-]{36}\/[a-f0-9-]{36}\.pdf$/.test(object)) return new Response(null, { status: 400 });
    if (req.method === 'POST' && token === service) {
      if (failNext) {
        failNext = false;
        return new Response(null, { status: 503 });
      }
      const bytes = new Uint8Array(await req.arrayBuffer());
      if (bytes.length > 5242880 || req.headers.get('content-type') !== 'application/pdf')
        return new Response(null, { status: 400 });
      sql("insert into storage.objects(bucket_id,name) values('career-cvs','" + object + "')");
      storage.set(object, bytes);
      return Response.json({ Key: object });
    }
    const asUser = token === session.access_token;
    const pre =
      'set role authenticated; set request.jwt.claims = \'{"sub":"' + (asUser ? admin : other) + '"}\'; ';
    const where = " from storage.objects where bucket_id='career-cvs' and name='" + object + "'";
    if (!sql(pre + 'select id' + where)) return new Response(null, { status: 403 });
    if (req.method === 'DELETE') {
      if (!sql(pre + 'delete' + where + ' returning id')) return new Response(null, { status: 403 });
      storage.delete(object);
      return Response.json([{ name: object }]);
    }
    if (req.method === 'GET')
      return new Response(storage.get(object), { headers: { 'Content-Type': 'application/pdf' } });
  }
  return new Response(null, { status: 404 });
}

Deno.serve({ hostname: '127.0.0.1', port: 56271 }, async (req) => {
  // The real handler sets its own CORS headers, as it does in production.
  if (new URL(req.url).pathname === '/functions/v1/apply-vacancy') return apply(req);
  const response = await route(req);
  const headers = new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS,PATCH,DELETE,HEAD');
  headers.set('Access-Control-Allow-Headers', '*');
  headers.set('Access-Control-Expose-Headers', 'Content-Range');
  return new Response(response.body, { status: response.status, headers });
});
