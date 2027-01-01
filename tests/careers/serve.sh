#!/bin/bash
# Only use the private socket of a disposable database created by the test runner.
set -euo pipefail
[[ "$PGHOST" = "$QA" && "$PGHOST" = */dek-careers.* && "$PGDATABASE" = postgres ]] || exit 2
export PGRST_DB_URI="postgres://authenticator@/postgres?host=$PGHOST&port=$PGPORT"
export PGRST_DB_ANON_ROLE=anon PGRST_SERVER_PORT=56270 PGRST_SERVER_HOST=127.0.0.1
export PGRST_JWT_SECRET="$(openssl rand -hex 32)"
export SUPABASE_SERVICE_ROLE_KEY="$(node -e 'const c=require("node:crypto"),b=x=>Buffer.from(JSON.stringify(x)).toString("base64url"),s=b({alg:"HS256",typ:"JWT"})+"."+b({role:"service_role",exp:Math.floor(Date.now()/1000)+3600});console.log(s+"."+c.createHmac("sha256",process.env.PGRST_JWT_SECRET).update(s).digest("base64url"))')"
export SUPABASE_URL=http://127.0.0.1:56271
export APPLY_EXTRA_ORIGINS=http://127.0.0.1:56272
export VITE_SUPABASE_URL=$SUPABASE_URL VITE_SUPABASE_ANON_KEY=local-anon
postgrest > "$QA/postgrest.log" 2>&1 &
pgapi=$!
deno run --allow-env=APPLY_EXTRA_ORIGINS,SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY,PGRST_JWT_SECRET --allow-net=127.0.0.1:56271,127.0.0.1:56270 --allow-run=psql tests/careers/server.ts > "$QA/deno.log" 2>&1 &
edge=$!
node_modules/.bin/vite --host 127.0.0.1 --port 56272 --strictPort > "$QA/vite.log" 2>&1 &
web=$!
trap 'kill "$pgapi" "$edge" "$web" 2>/dev/null || true' EXIT
trap 'exit 0' TERM INT
wait
