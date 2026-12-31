import { ArrowUpRight } from "lucide-react";
import CopyLinkButton from "./CopyLinkButton";
import "./AndroidTvDownloads.css";

interface TvDownload {
  id: string;
  source: string;
  name: string;
  description: string;
  url: string;
}

const tvDownloads: TvDownload[] = [
  {
    id: "x-plore",
    source: "APKMirror",
    name: "X-plore File Manager",
    description: "Dual-pane file manager for sideloading and managing APKs on Android TV.",
    url: "https://www.apkmirror.com/apk/lonely-cat-games/x-plore-file-manager/",
  },
  {
    id: "projectivy",
    source: "GitHub Releases",
    name: "Projectivy Launcher",
    description: "Ad-free, customizable Android TV home screen launcher APK releases.",
    url: "https://github.com/spocky/miproja1/releases",
  },
];

export default function AndroidTvDownloads() {
  return (
    <section
      id="android-tv-downloads"
      className="wrap tv-downloads"
      aria-labelledby="tv-downloads-heading"
    >
      <div className="section-title">
        <div>
          <p className="eyebrow">TV Utilities</p>
          <h2 id="tv-downloads-heading">
            Android TV Downloads <sup>{String(tvDownloads.length).padStart(2, "0")}</sup>
          </h2>
        </div>
      </div>
      <p className="tv-lead">
        APK download pages displayed with complete URLs for easy typing with an Android TV remote.
      </p>
      <ul className="tv-list">
        {tvDownloads.map((item, index) => (
          <li key={item.id} className="tv-item">
            <div className="tv-meta">
              <p className="category">
                <span>{String(index + 1).padStart(2, "0")}</span> {item.source}
              </p>
              <h3>{item.name}</h3>
              <p className="tv-desc">{item.description}</p>
            </div>
            <div className="tv-body">
              <div className="tv-url-box">
                <span className="tv-url-label" id={`${item.id}-url-label`}>
                  Complete URL
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tv-url"
                  aria-describedby={`${item.id}-url-label`}
                >
                  {item.url}
                </a>
              </div>
              <div className="tv-actions">
                <a
                  className="button primary"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open download page for ${item.name} (opens in new tab)`}
                >
                  Open download page <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <CopyLinkButton url={item.url} name={item.name} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
