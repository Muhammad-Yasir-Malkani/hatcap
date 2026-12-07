const questions = [
  [
    "What does the website design process look like?",
    "We begin with your goals and audience, shape the strategy and structure, design the experience, then refine and prepare it for launch together.",
  ],
  [
    "What do you need from us to get started?",
    "A little context goes a long way: what you do, who you want to reach, what is not working today, and any timing or budget considerations. We will work through the rest together.",
  ],
  [
    "Can you work with an existing brand?",
    "Absolutely. We can work within your current identity or help evolve it where the digital experience needs something more.",
  ],
  [
    "Do you design and build websites?",
    "We bring strategy, design and development together, with the scope tailored to the needs of each project. Tell us what you need and we will recommend an approach.",
  ],
  [
    "How much will my project cost?",
    "The packages above are starting points, not one-size-fits-all quotes. The final investment depends on the scope and will be discussed before work begins.",
  ],
];

export function WebsiteFaq() {
  return (
    <section className="section-pad website-faq">
      <div className="section-kicker">
        <span>THE DETAILS / FAQ</span>
        <span>BEFORE WE BEGIN</span>
      </div>
      <div className="faq-layout">
        <div>
          <span className="eyebrow">A LITTLE MORE CLARITY</span>
          <h2>
            Good questions.
            <br />
            <span className="serif-italic">Better beginnings.</span>
          </h2>
          <p>
            Everything starts with a conversation. Here are a few things you
            might be wondering.
          </p>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
