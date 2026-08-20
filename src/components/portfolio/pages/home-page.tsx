"use client";
import { site, type PageId } from "@/lib/portfolio-data";
import { SocialLinks } from "../social";
export function HomePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return <section className="wix-home"><div className="wix-home-grid">
    <div className="wix-profile-card"><img className="wix-profile-photo" src="https://static.wixstatic.com/media/145e99_c378791147f4497d869e506a022a4af5~mv2.jpg/v1/crop/x_0,y_227,w_1546,h_1546/fill/w_410,h_410,al_c,q_90/wiad_2025_136.jpg" alt="Gauri Parnaik" /><h1>I&apos;m {site.name}</h1><span className="wix-blue-rule" /><p>{site.tagline}</p><div className="wix-social-strip"><SocialLinks socials={site.socials} size="md" variant="ink" /></div></div>
    <div className="wix-intro"><p className="wix-eyebrow">{site.heroIntro}</p><h2>{site.heroLine}</h2><p className="wix-hero-sub">{site.heroSub}</p><div className="wix-actions"><button className="wix-button wix-button-primary" onClick={() => onNavigate("work")}>My Work</button><button className="wix-button wix-button-secondary" onClick={() => onNavigate("about")}>About Me</button></div></div>
  </div></section>;
}
