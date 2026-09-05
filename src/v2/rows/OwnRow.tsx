/** What he owns, stated without numbering — this is a set, not a sequence. */
export default function OwnRow({ items }: { items: { k: string; v: string }[] }) {
  return (
    <section className="row row--stack" id="capabilities">
      <div className="row__human">
        <span className="eyebrow-2">What I own</span>
        <h2 className="h-sect">Half engineering, half making the work land.</h2>
        <p className="prose">
          Scoped, estimated, reviewed, and out the door on the date I gave the client.
        </p>
      </div>
      <div className="row__agent">
        <dl className="own">
          {items.map((c) => (
            <div className="own__i" key={c.k}>
              <dt>{c.k}</dt>
              <dd>{c.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
