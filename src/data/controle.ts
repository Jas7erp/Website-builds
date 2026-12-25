/** Zoekt overal in de data naar objecten met `bevestigd: false` en geeft hun pad terug. */
export function vindOnbevestigd(data: unknown, pad = ''): string[] {
  if (typeof data !== 'object' || data === null) return [];
  const hier = 'bevestigd' in data && data.bevestigd !== true ? [pad] : [];
  return [...hier, ...Object.entries(data).flatMap(([k, v]) => vindOnbevestigd(v, pad ? `${pad}.${k}` : k))];
}

/** Blokkeert publicatie zolang er onbevestigde gegevens zijn. */
export function controleerPublicatie(concept: boolean, data: unknown) {
  const open = vindOnbevestigd(data);
  if (!concept && open.length) {
    throw new Error(`Publicatie geblokkeerd. Nog te bevestigen:\n- ${open.join('\n- ')}`);
  }
}
