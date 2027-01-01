// Public form endpoint. The browser never receives a privileged key or an object path.
const maxFile = 5 * 1024 * 1024;
const maxBody = maxFile + 32 * 1024;
// Only the DEK Studio website may call this from a browser. APPLY_EXTRA_ORIGINS
// (comma separated) is for local tests and is not set in production.
const origins = new Set([
  'https://www.dek-studio.com',
  'https://dek-studio.com',
  ...(Deno.env.get('APPLY_EXTRA_ORIGINS') ?? '').split(',').filter(Boolean),
]);

function corsFor(request: Request): Record<string, string> {
  const origin = request.headers.get('origin');
  const headers: Record<string, string> = { Vary: 'Origin', 'Cache-Control': 'no-store' };
  if (origin && origins.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Headers'] = 'authorization, x-client-info, apikey, content-type';
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
  }
  return headers;
}

function reply(status: number, message: string) {
  return Response.json({ message }, { status });
}

async function readForm(request: Request) {
  // Bound streamed requests too, even without a Content-Length header.
  const reader = request.body?.getReader();
  if (!reader || Number(request.headers.get('content-length')) > maxBody) return null;
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > maxBody) {
      await reader.cancel();
      return null;
    }
    chunks.push(new Uint8Array(value));
  }
  return new Response(new Blob(chunks), {
    headers: { 'content-type': request.headers.get('content-type') ?? '' },
  }).formData();
}

async function validPdf(file: File) {
  if (!/\.pdf$/i.test(file.name) || file.type !== 'application/pdf' || file.size < 12 || file.size > maxFile)
    return false;
  const header = await file.slice(0, 8).text();
  const trailer = await file.slice(-1024).text();
  return /^%PDF-[12]\.\d/.test(header) && /%%EOF\s*$/.test(trailer);
}

const url = Deno.env.get('SUPABASE_URL');
const secret =
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ||
  JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}').default;

function post(path: string, body: string | File) {
  const headers = new Headers({
    apikey: secret,
    'Content-Type': typeof body === 'string' ? 'application/json' : 'application/pdf',
  });
  if (!secret.startsWith('sb_secret_')) headers.set('Authorization', 'Bearer ' + secret);
  return fetch(url + path, { method: 'POST', body, headers, signal: AbortSignal.timeout(45000) });
}

const received = () => reply(200, 'received');
const unavailable = () => reply(503, 'unavailable');

export async function apply(request: Request): Promise<Response> {
  const origin = request.headers.get('origin');
  const cors = corsFor(request);
  if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
  const response = origin && !origins.has(origin) ? reply(403, 'origin') : await handle(request);
  for (const [name, value] of Object.entries(cors)) response.headers.set(name, value);
  return response;
}

async function handle(request: Request): Promise<Response> {
  if (request.method !== 'POST') return reply(405, 'method');
  if (!url || !secret) return unavailable();
  const form = await readForm(request).catch(() => null);
  if (!form) return reply(400, 'invalid');
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const vacancy = field('vacancy_id');
  const name = field('full_name');
  const email = field('email').toLowerCase();
  const phone = field('phone');
  const note = field('cover_note');
  const cv = form.get('cv');

  if (
    !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(vacancy) ||
    name.length < 2 ||
    name.length > 140 ||
    /[\r\n]/.test(name) ||
    email.length > 254 ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    !/^\+?[0-9(). -]{7,30}$/.test(phone) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, '')) ||
    note.length > 3000 ||
    field('consent') !== 'yes' ||
    field('website') ||
    [...form.values()].filter((value) => value instanceof File).length !== 1 ||
    [name, email, phone, note].some((v) => v.includes('\0'))
  ) {
    return reply(400, 'invalid');
  }
  if (!(cv instanceof File) || !(await validPdf(cv))) return reply(400, 'pdf');

  try {
    const reservation = await post(
      '/rest/v1/rpc/reserve_job_application',
      JSON.stringify({
        p_vacancy: vacancy,
        p_name: name,
        p_email: email,
        p_phone: phone,
        p_note: note,
      })
    );
    if (!reservation.ok) return unavailable();
    const path = await reservation.json();
    // Retrying a completed application must not overwrite the original or expose applicant details.
    if (path === 'received') return received();
    if (path === 'closed') return reply(409, 'closed');
    if (path === 'busy' || path === 'pending') return reply(429, path);
    if (
      typeof path !== 'string' ||
      !path.startsWith(vacancy + '/') ||
      !/^[a-f0-9-]{36}\/[a-f0-9-]{36}\.pdf$/.test(path)
    )
      return unavailable();

    const upload = await post('/storage/v1/object/career-cvs/' + path, cv);
    if (!upload.ok) {
      await post('/rest/v1/rpc/cancel_job_upload', JSON.stringify({ p_path: path }));
      return unavailable();
    }
    return received();
  } catch {
    // A timeout may follow a successful write. The database resolves the next retry.
    return unavailable();
  }
}
