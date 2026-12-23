import { Mail } from "lucide-react";

export const email = "snobil2006@gmail.com";
export const github = "https://github.com/Nobil-libon";
const linkedin = "https://www.linkedin.com/in/nobil-s/";

export function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.11.79-.25.79-.56v-2.17c-3.22.7-3.9-1.36-3.9-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.04 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.28-1.29-5.28-5.74 0-1.27.45-2.3 1.19-3.11-.12-.3-.52-1.48.11-3.07 0 0 .97-.31 3.19 1.19a11.14 11.14 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.59.23 2.77.11 3.07a4.5 4.5 0 0 1 1.19 3.11c0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.06.79 2.15v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
    </svg>
  );
}

export function Socials({ includeEmail = false }: { includeEmail?: boolean }) {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4.5 9v11H8V9Zm1.75-5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9v11h3.5v-6c0-3 4-3.4 4 0v6H21v-6.7c0-5.6-5.7-5.4-7.5-2.8V9Z"/>
        </svg>
        LinkedIn
      </a>
      {includeEmail && <a href={`mailto:${email}`}><Mail size={19} />Email</a>}
    </div>
  );
}
