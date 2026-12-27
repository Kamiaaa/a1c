/* Client-safe helpers for media that can be an image or an mp4 video. */

export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

export const isVideoUrl = (url: string) => /\.mp4(\?.*)?$/i.test(url);

const CLOUDINARY_VIDEO = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(v\d+\/.+)\.mp4$/i;

/** Compressed, width-limited video plus a first-frame poster. Other URLs pass through unchanged. */
export function videoSources(url: string, width: number): { src: string; poster?: string } {
  const m = url.match(CLOUDINARY_VIDEO);
  if (!m) return { src: url };
  return {
    src: `${m[1]}q_auto,c_limit,w_${width}/${m[2]}.mp4`,
    poster: `${m[1]}so_0,q_auto,c_limit,w_${width}/${m[2]}.jpg`,
  };
}
