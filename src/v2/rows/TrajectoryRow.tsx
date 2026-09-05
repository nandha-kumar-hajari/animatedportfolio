type Item = {
  year: string;
  role: string;
  org: string;
  headline: string;
  body: string;
  tags: string[];
};

/**
 * The one place numbering earns its keep: these are years, and the order is the
 * argument — stores, then cloud and accessibility, then the transformation,
 * then the tool that came out of it.
 */
export default function TrajectoryRow({ items }: { items: Item[] }) {
  return (
    <section className="row row--stack" id="trajectory">
      <div className="row__human">
        <span className="eyebrow-2">Trajectory</span>
        <h2 className="h-sect">Five years, one direction.</h2>
        <p className="prose">
          Shipping to real users, then to constrained users, then teaching a company to ship
          with agents.
        </p>
      </div>

      <div className="row__agent">
        <ol className="tl">
          {items.map((t) => (
            <li className="tl__i" key={t.year}>
              <span className="tl__y">{t.year}</span>
              <div className="tl__c">
                <h3 className="tl__h">{t.headline}</h3>
                <p className="tl__r">
                  {t.role} · {t.org}
                </p>
                <p className="tl__b">{t.body}</p>
                <ul className="tl__t">
                  {t.tags.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
