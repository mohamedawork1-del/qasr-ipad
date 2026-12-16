// All paths refer to the approved assets in /public/media (served from site root).
// Filenames are the actual PNG names supplied in the asset package.
export const media = {
  video: {
    // Frequent-keyframe web derivative (keyframe every 6 frames, no B-frames) for smooth
    // forward/reverse seeking. Same 282 frames and timing as the approved original.
    scrub: '/media/videos/estate-to-entrance-scrub.mp4',
    // Approved original — preserved unmodified and used as a fallback source.
    original: '/media/videos/estate-to-entrance.mp4',
  },
  images: {
    estateAerial: '/media/images/estate-aerial.png',
    entranceFinal: '/media/images/entrance-final-frame.png',
    cutaway: '/media/images/villa-cutaway.png',
    exterior: '/media/images/villa-exterior.png',
    entrance: '/media/images/villa-entrance.png',
    living: '/media/images/villa-living.png',
    suite: '/media/images/villa-suite.png',
    courtyard: '/media/images/villa-courtyard.png',
    sunset: '/media/images/villa-sunset.png',
  },
} as const;

/** Intrinsic size of villa-cutaway.png (from media-manifest.json). */
export const CUTAWAY_SIZE = { w: 1671, h: 941 };
/** Intrinsic size shared (±2px) by the other 16:9 stills. */
export const STILL_SIZE = { w: 1672, h: 941 };

import type { RoomId } from './i18n';

/**
 * Hotspot positions as a percentage of the cutaway image (physical left/top —
 * they never mirror in RTL because the image itself does not mirror).
 * Placed by eye on the illustration; they indicate the area, not a surveyed location.
 */
export const hotspots: { id: RoomId; x: number; y: number; image: string }[] = [
  { id: 'suite', x: 30.5, y: 27, image: media.images.suite },
  { id: 'living', x: 51.5, y: 43, image: media.images.living },
  { id: 'courtyard', x: 66.5, y: 84, image: media.images.courtyard },
];
