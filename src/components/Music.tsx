import { music } from "../data";
import { reveal } from "../hooks";

/** "A little music. A lot of ideas." — copy on the left, Spotify-style playlist card on the right. */
export function Music() {
  return (
    <section id="music">
      <div className="music-card" ref={reveal()}>
        <div className="music-copy">
          <h2 className="music-title">
            A little music.
            <span>A lot of ideas.</span>
          </h2>
          <p className="hero-lead">
            The soundtrack behind the way I turn ideas into something real.
            Take a peek at the playlist I keep on rotation while I code.
          </p>
          <a className="music-link" href={music.url} target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-music" />
            Listen on Spotify
            <i className="fa-solid fa-arrow-up-right-from-square" />
          </a>
        </div>

        <div className="player">
          <iframe
            title={`${music.title} by ${music.artist} on Spotify`}
            src={music.embed}
            width="100%"
            height="380"
            frameBorder="0"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </div>
      </div>
    </section>
  );
}
