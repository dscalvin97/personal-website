import { FieldToggle } from "@/components/field-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/content";

/**
 * FOOTER 5 + 7, revised: the man page is a small workshop notice,
 * not a wall. Colophon sits beside it with the honest analytics line.
 */
export function SiteFooter() {
  const ext = {
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <footer className="site-foot">
      <div className="shell">
        <div className="foot-grid">
          <div className="man">
            <div className="hd">
              CALVIN(1)&nbsp;&nbsp;General Commands
              Manual&nbsp;&nbsp;CALVIN(1)
            </div>
            <b>NAME</b>
            <br />
            &nbsp;&nbsp;&nbsp;calvin — makes software, 3D renders, and crochet
            patterns
            <br />
            <b>SYNOPSIS</b>
            <br />
            &nbsp;&nbsp;&nbsp;calvin{" "}
            <span className="args">[software|3d|craft] [--based mumbai]</span>
            <br />
            <b>SEE ALSO</b>
            <br />
            &nbsp;&nbsp;&nbsp;
            <span className="also">
              <a href={`mailto:${profile.email}`}>mail</a>(1){" "}
              <a href={profile.resumePdf} download="Calvin-Dsouza-Resume.pdf">
                cv
              </a>
              (1){" "}
              <a href={profile.links.github} {...ext}>
                github
              </a>
              (1){" "}
              <a href={profile.links.gumroad} {...ext}>
                gumroad
              </a>
              (1){" "}
              <a href={profile.links.linkedin} {...ext}>
                linkedin
              </a>
              (1)
            </span>
          </div>
          <div className="colophon">
            <p>
              No cookies. Cookieless analytics. No newsletter pop-up. Set in
              Geist Mono and Schibsted Grotesk,{" "}
              <a href="https://nextjs.org" {...ext}>
                built with Next.js
              </a>
              .{" "}
              <a href="https://github.com/dscalvin97/personal-website" {...ext}>
                source
              </a>{" "}
              · <a href="/sitemap.xml">sitemap</a>
            </p>
            <div className="colophon-row">
              <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <ThemeToggle />
                <FieldToggle />
              </span>
              <span>calvin.makes.fyi</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
