import { HoverLetters } from "./HoverLetters";

type SectionHeadingProps = { kicker?: string; title: string; description?: string };

export function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        {kicker && <span className="section-kicker">{kicker}</span>}
        <h2 className="motion-surface"><HoverLetters text={title} /></h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
