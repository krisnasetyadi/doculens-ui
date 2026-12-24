import { BRAND } from "@/lib/brand";
import type { ProductVideo } from "../_lib/product-video";

/**
 * The promo video with the browser's own controls: play, pause, sound, captions, full screen, all
 * usable from the keyboard. It never starts by itself, and nothing but the poster is downloaded
 * before someone presses play.
 */
export function VideoSection({ video }: { video: ProductVideo }) {
  return (
    <section id="video" aria-labelledby="video-title" className="page-width scroll-mt-10 py-[clamp(64px,7vw,112px)] text-center">
      <h2 id="video-title" className="type-display-md text-balance">
        See {BRAND.name} at work
      </h2>
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-labelledby="video-title"
        className="focus-ring mx-auto mt-10 h-auto w-full max-w-[1100px] rounded-3xl bg-ink shadow-overlay"
      >
        {video.sources.map((source) => (
          <source key={source.src} {...source} />
        ))}
        {video.captions.map((track, index) => (
          <track key={track.src} kind="captions" src={track.src} srcLang={track.language} label={track.label} default={index === 0} />
        ))}
      </video>
    </section>
  );
}
