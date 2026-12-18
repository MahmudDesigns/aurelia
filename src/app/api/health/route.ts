export const dynamic = "force-dynamic";

/**
 * Liveness probe. Aurelia Estates needs no database to run — the Postgres
 * check is imported lazily and only attempted when DATABASE_URL is present,
 * so this endpoint stays green on a fresh Vercel deploy with no env vars.
 */
export async function GET() {
  let database: "up" | "unavailable" | "not-configured" = "not-configured";

  if (process.env.DATABASE_URL) {
    try {
      const [{ db }, { sql }] = await Promise.all([import("@/db"), import("drizzle-orm")]);
      await db.execute(sql`select 1`);
      database = "up";
    } catch {
      database = "unavailable";
    }
  }

  return Response.json(
    { ok: true, service: "aurelia-estates", database, ts: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
