import { useState } from 'react';
import type { Track } from '../../types';
import { spotifyUrl } from '../../lib';
import { Icon } from '../Icon';
import styles from './Spotify.module.css';

/**
 * The official white Spotify logo from developer.spotify.com/design (never redraw trademarks).
 * Spotify's minimum sizes: full logo 70px wide (about 20px tall), icon 21px.
 * Falls back to the word "Spotify".
 */
export function SpotifyLogo({ height = 20, variant = 'full' }: { height?: number; variant?: 'full' | 'icon' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <b className={styles.word}>Spotify</b>;
  const src = variant === 'icon' ? '/brand/spotify-icon.svg' : '/brand/spotify-logo.svg';
  return <img src={src} alt="Spotify" style={{ height, width: 'auto' }} onError={() => setFailed(true)} />;
}

/** "Listen on Spotify" pill: the link-back Spotify requires next to its metadata. */
export function OpenInSpotify({ track }: { track: Track }) {
  const href = spotifyUrl(track);
  if (!href) return null;
  return (
    <a className={styles.open} href={href} target="_blank" rel="noopener noreferrer">
      {/* Icon only, so the pill doesn't read "Spotify Listen on Spotify". */}
      <SpotifyLogo variant="icon" height={21} /> <span>Listen on Spotify</span> <Icon name="external" size={12} />
    </a>
  );
}

/** "Search powered by Spotify" footer for result lists. */
export function SpotifyAttribution({ label = 'Search powered by' }: { label?: string }) {
  return (
    <a className={styles.attr} href="https://open.spotify.com" target="_blank" rel="noopener noreferrer">
      <span>{label}</span> <SpotifyLogo />
    </a>
  );
}
