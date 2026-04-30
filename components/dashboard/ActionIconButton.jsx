import Link from "next/link";

function buildActionClassName(tone = "muted", className = "") {
  return `dashboard-action-button dashboard-action-${tone} ${className}`.trim();
}

function ActionIconLink({ href, icon: Icon, label, tone = "primary", className = "" }) {
  return (
    <Link href={href} className={buildActionClassName(tone, className)} aria-label={label} title={label}>
      <Icon size={16} aria-hidden="true" />
    </Link>
  );
}

function ActionIconButton({ icon: Icon, label, tone = "primary", type = "submit", className = "" }) {
  return (
    <button type={type} className={buildActionClassName(tone, className)} aria-label={label} title={label}>
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}

export { ActionIconButton, ActionIconLink };
