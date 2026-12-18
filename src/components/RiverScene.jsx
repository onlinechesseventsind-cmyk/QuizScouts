/**
 * Purely decorative river backdrop: sky, sun, clouds, hills and gentle water.
 * Children's content is passed in as `children` and floats above the water.
 */
export default function RiverScene({ children, className = '', label }) {
  return (
    <section className={`river ${className}`.trim()} aria-label={label}>
      <div className="river__sky" aria-hidden="true">
        <span className="river__sun" />
        <span className="river__cloud river__cloud--1" />
        <span className="river__cloud river__cloud--2" />
        <span className="river__cloud river__cloud--3" />
        <span className="river__hills" />
        <span className="river__birds">ᨒ ᨒ</span>
      </div>

      <div className="river__water">
        <span className="river__wave river__wave--1" aria-hidden="true" />
        <span className="river__wave river__wave--2" aria-hidden="true" />
        <span className="river__lily river__lily--1" aria-hidden="true" />
        <span className="river__lily river__lily--2" aria-hidden="true" />
        <span className="river__ripple river__ripple--1" aria-hidden="true" />
        <span className="river__ripple river__ripple--2" aria-hidden="true" />
        <span className="river__fish" aria-hidden="true">
          🐟
        </span>

        <div className="river__content">{children}</div>
      </div>
    </section>
  );
}
