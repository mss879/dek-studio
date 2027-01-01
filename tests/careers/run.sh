#!/bin/bash
# Run from the repository root. Creates an isolated database on a private Unix socket.
set -euo pipefail
export QA LC_ALL=en_US.UTF-8
QA=$(mktemp -d "${TMPDIR:-/tmp}/dek-careers.XXXXXXXX")
QA=$(cd "$QA" && pwd -P)
export PGDATABASE=postgres PGPORT=56269 PGHOST="$QA" PGUSER="$(id -un)"
unset PGSERVICE PGPASSWORD PGOPTIONS PGHOSTADDR
server=''
cleanup() {
  if [[ -n "$server" ]]; then
    kill -TERM "$server" 2>/dev/null || true
    wait "$server" 2>/dev/null || true
  fi
  if [[ -f "$QA/db/postmaster.pid" ]]; then
    pg_ctl -D "$QA/db" -m fast stop
  fi
  # Only remove the newly created, stopped cluster. Keep evidence in QA.
  if [[ -f "$QA/db/PG_VERSION" && ! -f "$QA/db/postmaster.pid" ]]; then
    node -e 'require("node:fs").rmSync(process.env.QA+"/db",{recursive:true})'
  fi
  echo "Local evidence in $QA"
}
trap cleanup EXIT
for port in 56270 56271 56272; do
  if curl --silent --output /dev/null "http://127.0.0.1:$port/"; then
    echo "Port $port is already in use. Stop the other test stack."
    exit 1
  fi
done
initdb -D "$QA/db" -A trust -E UTF8 --locale=C > "$QA/init.log"
pg_ctl -D "$QA/db" -o "-k $QA -p $PGPORT -h ''" -l "$QA/db.log" start
psql -Xq -v ON_ERROR_STOP=1 -f tests/careers/bootstrap.sql -f tests/careers/policies.sql
createdb careers_standalone
psql -Xq -d careers_standalone -v ON_ERROR_STOP=1 -v standalone=1 -f tests/careers/bootstrap.sql -f tests/careers/policies.sql
echo 'PASS C03 C05 C06 C07 C08 standalone and existing schema, repeat migration, role isolation, stale reservations, deletion and throttling' > "$QA/results.log"
bash tests/careers/serve.sh &
server=$!
for port in 56270 56271 56272; do
  curl --silent --show-error --output /dev/null --retry 8 --retry-connrefused --retry-delay 1 "http://127.0.0.1:$port/"
done
node tests/careers/browser.cjs | tee -a "$QA/results.log"
node tests/careers/uploads.cjs | tee -a "$QA/results.log"
# Independent checks, run side by side.
jobs=()
node_modules/.bin/tsc -p tsconfig.app.json & jobs+=($!)
deno check supabase/functions/apply-vacancy/index.ts tests/careers/server.ts & jobs+=($!)
deno lint supabase/functions/apply-vacancy & jobs+=($!)
npm run lint & jobs+=($!)
npm run build & jobs+=($!)
for job in "${jobs[@]}"; do wait "$job"; done
echo 'PASS C08 TypeScript, Deno checks, ESLint and production build' >> "$QA/results.log"
# The acceptance matrix is kept in the local docs folder only.
if [[ -f docs/TEST_MATRIX.md ]]; then node tests/careers/check.cjs "$QA/results.log"; fi
