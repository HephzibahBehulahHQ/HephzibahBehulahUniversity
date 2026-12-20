/**
 * Disposable EE101 design-review checks. No connection string, persisted data or network setup.
 * Node 22.18+ with an existing @electric-sql/pglite 0.3.14 toolchain:
 *   node scripts/check-ee101-portfolio-sql.mjs --preflight
 *   node scripts/check-ee101-portfolio-sql.mjs
 * Browser / Node callers can import verifyPortfolioSQL(PGlite, sources, extra).
 * Supply the PGlite class and a plain object mapping each basename in files to
 * trusted SQL text from the same revision. An optional async extra(db) runs
 * synthetic tests after both fixtures. The db closes before the promise resolves.
 *
 * The local auth schema, claims and roles are minimal test doubles. These checks
 * cannot verify hosted grants, token verification, concurrent requests, storage,
 * or operational readiness. Review and deployment remain separate decisions.
 */
export const files = Object.freeze([
  'university-schema.sql', 'check-university.sql',
  'ee101-portfolio-review.sql', 'check-ee101-portfolio-review.sql'
]);

// Narrow source checks for the current fixture conventions. PostgreSQL parses the SQL.
export function preflight(sources) {
  return files.map((name, i) => {
    const sql = sources?.[name];
    if (typeof sql !== 'string' || !sql.trim()) throw Error('Missing SQL file ' + name);
    const tags = sql.match(/\$(?:[a-z_]\w*)?\$/gi) || [];
    if (tags.some((tag, j) => j % 2 === 0 && tag !== tags[j + 1])) {
      throw Error('Unpaired dollar quote in ' + name);
    }
    if (i % 2 && (!/^\s*begin;\s*set constraints all deferred;\s*/im.test(sql)
        || !/^\s*do\s+\$(?:[a-z_]\w*)?\$/im.test(sql) || !/\brollback;\s*$/i.test(sql))) {
      throw Error('Expected deferred rollback fixture in ' + name);
    }
    return sql;
  });
}

const setup = `
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create schema hephzibah_university;
create schema auth;
create table auth.users(id uuid primary key);
create function auth.jwt() returns jsonb language sql stable as $jwt$
  select nullif(current_setting('request.jwt.claims', true), '')::jsonb
$jwt$;
create function auth.uid() returns uuid language sql stable as $uid$
  select (auth.jwt()->>'sub')::uuid
$uid$;
grant usage on schema hephzibah_university, auth to anon, authenticated, service_role;
`;

const tables = ['memberships', 'enrolments', 'practice_records', 'submissions',
  'ee101_portfolio_attempts', 'ee101_portfolio_panels', 'ee101_portfolio_decisions'];

async function checkRollback(db, fixture, count) {
  const { rows } = await db.query('select current_user = session_user as restored');
  if (rows[0]?.restored !== true) throw Error('Role still changed after ' + fixture);
  const names = tables.slice(0, count).map(name => 'hephzibah_university.' + name);
  for (const name of ['auth.users', ...names]) {
    const result = await db.query('select count(*)::int as remaining from ' + name);
    if (result.rows[0]?.remaining !== 0) throw Error('Rows remain in ' + name + ' after ' + fixture);
  }
}

export async function verifyPortfolioSQL(PGlite, sources, extra) {
  const sql = preflight(sources);
  const db = new PGlite('memory://');
  try {
    await db.waitReady;
    await db.exec(setup);
    for (const i of [0, 2]) {
      await db.exec('begin;\n' + sql[i] + '\ncommit;');
      await db.exec(sql[i + 1]);
      await checkRollback(db, files[i + 1], i === 0 ? 4 : tables.length);
    }
    return { passed: [files[1], files[3]], extra: await extra?.(db) };
  } finally {
    await db.close();
  }
}

if (typeof process !== 'undefined' && process.versions?.node && import.meta.main) {
  const { readFile } = await import('node:fs/promises');
  const sources = {};
  for (const name of files) {
    sources[name] = await readFile(new URL('../database/' + name, import.meta.url), 'utf8');
  }
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--preflight') {
    preflight(sources);
    console.log('Source preflight passed. SQL was not executed.');
  } else if (args.length === 0) {
    const { PGlite } = await import('@electric-sql/pglite');
    const result = await verifyPortfolioSQL(PGlite, sources);
    console.log('In-memory rollback checks passed for ' + result.passed.join(', '));
  } else {
    throw Error('Usage: node scripts/check-ee101-portfolio-sql.mjs [--preflight]');
  }
}
