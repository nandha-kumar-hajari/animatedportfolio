type P = { email: string; github: string; linkedin: string; location: string; resume: string };

/** Human ask on the left; the machine-readable values on the right. */
export default function ContactRow({ profile }: { profile: P }) {
  return (
    <section className="row row--end" id="contact">
      <div className="row__human">
        <span className="eyebrow-2">Contact</span>
        <h2 className="h-lead">Hiring for agent engineering?</h2>
        <p className="prose">
          I am open to lead roles building the layer between agents and the people using them.
          Fastest way to reach me is email.
        </p>
        <a className="btn-2 btn-2--solid" href={`mailto:${profile.email}`}>
          Start a conversation
        </a>
      </div>
      <div className="row__agent">
        <span className="eyebrow-2">Endpoints</span>
        <dl className="ep">
          <div>
            <dt>email</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </dd>
          </div>
          <div>
            <dt>github</dt>
            <dd>
              <a href={profile.github} target="_blank" rel="noreferrer">
                nandha-kumar-hajari
              </a>
            </dd>
          </div>
          <div>
            <dt>linkedin</dt>
            <dd>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                nandha-kumar-hajari
              </a>
            </dd>
          </div>
          <div>
            <dt>based</dt>
            <dd>{profile.location} — remote to US</dd>
          </div>
          <div>
            <dt>resume</dt>
            <dd>
              <a href={profile.resume} download>
                download
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
