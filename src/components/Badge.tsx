const VARIANTS = {
  model: {
    label: "Modelový příklad",
    className: "bg-brand-50 text-brand-800 ring-brand-100",
    icon: <path d="M4 7h16M4 12h10M4 17h7" />,
  },
  preview: {
    label: "Náhled aplikace",
    className: "bg-white text-body ring-line",
    icon: <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 15h2" />,
  },
} as const;

export default function Badge({ type }: { type: keyof typeof VARIANTS }) {
  const variant = VARIANTS[type];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${variant.className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {variant.icon}
      </svg>
      {variant.label}
    </span>
  );
}
