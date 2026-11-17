import { reviews } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function Reviews() {
  return <section className="section" id="reviews"><div className="container">
      <SectionHeading kicker="Farvez · Client work" title="Client testimonials." description="Feedback on Farvez’s past client projects, presented separately from the ZenexCloud and Betopia product directory." />
    <div className="review-grid">{reviews.map((review, index) => <article className="review-card motion-card motion-surface" key={`${review.name}-${index}`}>
      <div className="review-top"><div><strong><HoverLetters text={review.name} /></strong><span>{review.country} · {review.project}</span></div><b>{review.rating.toFixed(1)}</b></div>
      <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, i) => <span key={i}>{i < Math.floor(review.rating) ? "★" : "☆"}</span>)}</div>
      <blockquote>“{review.text}”</blockquote>
    </article>)}</div>
  </div></section>;
}
