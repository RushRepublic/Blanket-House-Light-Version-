// Accessible FAQ built on native <details>, so it works without JavaScript.
export default function ExperienceFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="xp-faq">
      {faqs.map((f) => (
        <details key={f.q} className="xp-faq__item">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
