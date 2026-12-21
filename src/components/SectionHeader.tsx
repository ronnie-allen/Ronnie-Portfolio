type SectionHeaderProps = {
  number: string;
  title: string;
  headingId: string;
};

export function SectionHeader({ number, title, headingId }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-header__num" aria-hidden="true">
        {number}
      </span>
      <h2 id={headingId} className="section-header__title">
        <span className="sr-only">{number} </span>
        {title}
      </h2>
    </div>
  );
}
