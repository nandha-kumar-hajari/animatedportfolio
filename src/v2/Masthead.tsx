import { profile } from "../data/content";

/** Quiet masthead. The work is the hero, so the name is a caption, not a mural. */
export default function Masthead() {
  return (
    <header className="mast">
      <div className="mast__l">
        <span className="mast__name">{profile.fullName}</span>
        <span className="mast__role">
          {profile.role}, {profile.company}
        </span>
      </div>
      <div className="mast__r">
        <span className="mast__where">{profile.location} — remote to US</span>
        <a className="mast__cv" href={profile.resume} download>
          Résumé
        </a>
      </div>
    </header>
  );
}
