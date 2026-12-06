import CopyEmail from "@/components/home/CopyEmail";
import { site } from "@/data/site";

const linkClass =
  "rounded border border-line px-4 py-2 hover:border-cyan hover:text-cyan";

export default function Contact() {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold text-purple">Get in touch</h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        I&apos;m open to new backend roles, preferably in Go. If you&apos;re
        hiring, or want to talk about something I&apos;ve built, send me a
        message.
      </p>

      <a
        href={`mailto:${site.email}`}
        className="mt-8 block w-fit max-w-full font-mono text-[clamp(1.05rem,4.2cqi,2.25rem)] font-bold break-all text-fg decoration-pink decoration-2 underline-offset-8 hover:text-pink hover:underline"
      >
        {site.email}
      </a>

      <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
        <a
          href={`mailto:${site.email}`}
          className="rounded border border-purple bg-purple px-4 py-2 font-bold text-bg-dark hover:border-pink hover:bg-pink"
        >
          Email me
        </a>
        <CopyEmail email={site.email} />
        {site.resume && (
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Resume
          </a>
        )}
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
