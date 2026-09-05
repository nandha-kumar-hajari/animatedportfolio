type Project = {
  id: string;
  name: string;
  year: string;
  role: string;
  blurb: string;
  detail: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

/** Left says what the problem was in plain words; right is what shipped. */
export default function WorkRow({ items }: { items: Project[] }) {
  return (
    <section className="row row--stack" id="work">
      <div className="row__human">
        <span className="eyebrow-2">Selected work</span>
        <h2 className="h-sect">Six problems, six shapes of answer.</h2>
        <p className="prose">
          Developer tooling, cloud governance, accessibility, commerce, telehealth, and a
          platform that grew past a thousand riders.
        </p>
      </div>

      <div className="row__agent">
        <ul className="wk">
          {items.map((p) => (
            <li className="wk__i" key={p.id}>
              <div className="wk__top">
                <h3 className="wk__n">{p.name}</h3>
                <span className="wk__y">{p.year}</span>
              </div>
              <p className="wk__b">{p.blurb}</p>
              <p className="wk__d">{p.detail}</p>
              <div className="wk__f">
                <ul className="wk__t">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.href && (
                  <a className="wk__l" href={p.href} target="_blank" rel="noreferrer">
                    {p.hrefLabel} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
