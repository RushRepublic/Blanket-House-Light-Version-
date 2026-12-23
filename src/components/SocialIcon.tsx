// Outline social icons that inherit the surrounding text colour (currentColor).
const paths: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" />
    </>
  ),
  Facebook: <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.2-.7.7-.7Z" />,
  YouTube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="3.5" />
      <path d="M10.5 9.5v5l4.2-2.5-4.2-2.5Z" />
    </>
  ),
  LinkedIn: <path d="M6.5 9.5v8M6.5 6.2v.1M10.5 17.5v-8M10.5 12.5c0-1.8 1.2-3 2.8-3s2.7 1.1 2.7 3v5" />,
};

export default function SocialIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name] ?? null}
    </svg>
  );
}
