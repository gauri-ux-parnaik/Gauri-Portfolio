"use client";
import { aboutContent, site, type PageId } from "@/lib/portfolio-data";
import { SocialLinks } from "../social";
export function AboutPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return <section className="wix-about"><div className="wix-about-shell">
    <div className="wix-about-hero"><img src="https://static.wixstatic.com/media/145e99_c378791147f4497d869e506a022a4af5~mv2.jpg/v1/fill/w_830,h_1056,al_c,q_90/wiad_2025_136.jpg" alt="Gauri Parnaik"/><div className="wix-about-intro"><h1>Hello, I’m Gauri <small>(rhymes with Dory or Rory)</small></h1>{aboutContent.intro.map(p=><p key={p}>{p}</p>)}</div></div>
    <div className="wix-story"><h2>My Story</h2><p><strong>TL;DR:</strong> {aboutContent.storyTldr.replace("TL;DR: ","")}</p>{aboutContent.sections.map(s=><div className="wix-story-section" key={s.headline}><h3>{s.headline}</h3><p>{s.body}</p></div>)}
      <div className="wix-about-contact"><h2>Contact</h2><p>{aboutContent.ctaBody.join(" ")}</p><SocialLinks socials={site.socials} size="md" variant="ink"/><button onClick={()=>onNavigate("contact")}>Get in Touch</button></div>
    </div>
  </div></section>;
}
