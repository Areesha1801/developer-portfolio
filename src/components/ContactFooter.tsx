import type { ReactNode } from "react";
import type { Profile } from "@/content/profile";

// "https://www.linkedin.com/in/example/" is shown as "linkedin.com/in/example".
function readableUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

type ContactRowProps = { label: string; value: string; href: string };

function ContactRow({ label, value, href }: ContactRowProps): ReactNode {
  return (
    <li className="border-b border-dark-line">
      <a
        href={href}
        className="flex flex-wrap justify-between gap-x-space-5 py-5 hover:text-dark-accent"
      >
        <span>{label}</span>
        <span className="wrap-anywhere">{value}</span>
      </a>
    </li>
  );
}

type ContactFooterProps = { profile: Profile; year: string | undefined };

export function ContactFooter({ profile, year }: ContactFooterProps): ReactNode {
  const { name, email, linkedIn, github } = profile;

  return (
    <footer id="contact" className="bg-text text-white [--focus-ring:var(--color-white)]">
      <div className="page-width pt-space-9 pb-10">
        <h2 className="text-h2">Contact</h2>
        <p className="mt-5 mb-10 max-w-[32em] text-lead text-dark-muted">
          Hiring for a full-stack role, or want to talk through one of these projects?
          {email && " Email is the fastest way to reach me."}
        </p>
        <ul className="border-t border-dark-line text-[clamp(1.1875rem,2.2vw,1.75rem)] font-semibold tracking-[-0.015em]">
          {email && <ContactRow label="Email" value={email} href={`mailto:${email}`} />}
          {linkedIn && (
            <ContactRow label="LinkedIn" value={readableUrl(linkedIn)} href={linkedIn} />
          )}
          <ContactRow label="GitHub" value={readableUrl(github)} href={github} />
        </ul>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-space-5 text-meta font-normal text-dark-muted">
          <p>
            {name}, {year}
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center text-white underline underline-offset-4 hover:text-dark-accent"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
