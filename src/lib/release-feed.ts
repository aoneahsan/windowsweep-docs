import type { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js';
import { afterQuietStart } from './quiet-start.ts';
import { parseReleaseRecord, type ReleaseRecord } from './release-state.ts';

type Config = { url: string; publishableKey: string; channel: 'production' | 'test' };

/**
 * Read one public release row; a broadcast is a signal to read, not data to trust.
 *
 * The row is read with a plain request as the page starts. The client that listens for broadcasts is 200 KB of script,
 * so it loads once the reader has begun or the page has gone quiet.
 */
export function watchRelease(
  config: Config,
  onRecord: (record: ReleaseRecord | null) => void
): () => void {
  if (!config.url || !config.publishableKey) {
    queueMicrotask(() => onRecord(null));
    return () => undefined;
  }
  let client: SupabaseClient | null = null;
  try {
    const url = new URL(config.url);
    if (url.protocol !== 'https:' && url.hostname !== 'localhost')
      throw new Error('Invalid release URL');
  } catch {
    queueMicrotask(() => onRecord(null));
    return () => undefined;
  }
  let active = true;
  let channel: RealtimeChannel | null = null;
  let pending = false;
  let reread = false;
  let lastReadAt = 0;
  let backoff = 1000;
  let retry: number | undefined;

  const read = async (force = false): Promise<void> => {
    if (!active) return;
    if (pending) {
      if (force) reread = true;
      return;
    }
    if (!force && Date.now() - lastReadAt < 60_000) return;
    pending = true;
    lastReadAt = Date.now();
    try {
      const response = await fetch(
        `${config.url}/rest/v1/latest_app_releases?select=version,severity,reason,min_native_version&platform=eq.docs&channel=eq.${config.channel}&limit=1`,
        {
          headers: { apikey: config.publishableKey, Accept: 'application/json' },
          cache: 'no-store',
        }
      );
      if (!response.ok) throw new Error(`Release record: ${response.status}`);
      const rows = (await response.json()) as unknown[];
      if (active) onRecord(parseReleaseRecord(rows[0]));
    } catch {
      // Keep a release already seen in this tab, including an urgent block.
      // A cold offline start still uses any normal notice saved on this device.
    } finally {
      pending = false;
      if (reread && active) {
        reread = false;
        void read(true);
      }
    }
  };

  const join = (): void => {
    if (!active || !client) return;
    const socket = client;
    if (channel) void socket.removeChannel(channel);
    const next = socket
      .channel(`releases:docs:${config.channel}`)
      .on('broadcast', { event: 'release' }, () => void read(true));
    channel = next;
    next.subscribe((status) => {
      if (!active) return;
      if (channel !== next) return;
      if (status === 'SUBSCRIBED') {
        backoff = 1000;
        void read(true);
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        channel = null;
        void socket.removeChannel(next);
        if (!retry) {
          retry = window.setTimeout(() => {
            retry = undefined;
            join();
          }, backoff);
          backoff = Math.min(backoff * 2, 30_000);
        }
      }
    });
  };
  const onVisible = (): void => {
    if (document.visibilityState === 'visible') void read();
  };
  const onOnline = (): void => {
    void read(true);
    if (!channel && !retry) join();
  };
  const listen = async (): Promise<void> => {
    await afterQuietStart();
    const { createClient } = await import('@supabase/supabase-js');
    if (!active) return;
    client = createClient(config.url, config.publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    join();
  };
  void read(true);
  void listen().catch(() => undefined);
  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('focus', onVisible);
  window.addEventListener('online', onOnline);
  return () => {
    active = false;
    document.removeEventListener('visibilitychange', onVisible);
    window.removeEventListener('focus', onVisible);
    window.removeEventListener('online', onOnline);
    if (retry) window.clearTimeout(retry);
    if (channel) void client?.removeChannel(channel);
  };
}
