export function HoverLetters({ text }: { text: string }) {
  return <span className="motion-text" aria-label={text}>
    {text.split(" ").map((word, wordIndex) => <span key={wordIndex}>
      {wordIndex > 0 ? " " : null}
      <span className="motion-word" aria-hidden="true">{Array.from(word).map((letter, index) => <span className="motion-letter" key={index}>{letter}</span>)}</span>
    </span>)}
  </span>;
}
