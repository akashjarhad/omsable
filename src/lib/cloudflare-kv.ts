/**
 * Cloudflare KV access helper.
 *
 * On Cloudflare Workers the filesystem is read-only, so admin edits to products
 * and the farm profile cannot be persisted with `fs`. When a KV namespace
 * binding named `OMSABLE_DATA` is configured in wrangler.jsonc, the data stores
 * use it for durable storage. Outside a Workers request context (plain
 * `next build`, Node `next dev` prerender, etc.) this returns `null` and the
 * stores gracefully fall back to the filesystem / bundled seed data.
 */

/** Minimal subset of the KV API we rely on (avoids a workers-types dependency). */
export interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

const BINDING = 'OMSABLE_DATA';

export async function getDataKV(): Promise<KVLike | null> {
  try {
    const mod = await import('@opennextjs/cloudflare');
    // Synchronous form: returns the context only inside a Worker request
    // invocation, and throws otherwise (caught below). This deliberately avoids
    // spinning up a build-time context.
    const ctx = mod.getCloudflareContext();
    const binding = (ctx?.env as Record<string, unknown> | undefined)?.[BINDING];
    if (
      binding &&
      typeof (binding as KVLike).get === 'function' &&
      typeof (binding as KVLike).put === 'function'
    ) {
      return binding as KVLike;
    }
  } catch {
    // Not in a Cloudflare request context — caller falls back to fs/seed.
  }
  return null;
}
